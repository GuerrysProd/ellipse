import { parseLead } from '@/lib/leads';
import { isMailConfigured, notifyCabinet } from '@/lib/server/mail';
import { insertDemande, isDatabaseConfigured } from '@/lib/server/supabase';

const MIN_FILL_TIME_MS = 2500;

/** Réception d'une demande : validation, filtre anti-robots, enregistrement et e-mail au cabinet. */
export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ ok: false, errors: { form: 'Requête invalide.' } }, { status: 400 });
  }

  const result = parseLead(input);
  if (!result.ok) return Response.json({ ok: false, errors: result.errors }, { status: 422 });
  const { lead } = result;

  // Champ piège rempli ou envoi trop rapide : on répond « ok » sans rien transmettre,
  // pour ne pas indiquer au robot qu'il a été détecté.
  if (lead.website !== '' || lead.elapsedMs < MIN_FILL_TIME_MS) return Response.json({ ok: true });

  const record = {
    receivedAt: new Date().toISOString(),
    kind: lead.kind,
    fields: lead.fields,
    // Preuve de l'accord à être recontacté : la demande de rappel vaut accord, les autres formulaires portent une case.
    consent: { given: lead.kind === 'rappel' ? true : lead.consent, at: new Date().toISOString() },
    context: lead.context,
    source: lead.source,
    attribution: lead.attribution,
  };

  // Chaque canal configuré reçoit la demande ; il suffit qu'un seul réussisse pour qu'elle ne soit pas perdue.
  const channels: [string, Promise<void>][] = [];
  if (isDatabaseConfigured()) {
    const { fields } = lead;
    channels.push([
      'base',
      insertDemande({
        kind: lead.kind,
        prenom: fields.prenom,
        nom: fields.nom,
        telephone: fields.telephone,
        email: fields.email || null,
        fields,
        context: lead.context,
        consent: record.consent,
        source: lead.source,
        attribution: lead.attribution,
      }),
    ]);
  }
  if (isMailConfigured()) channels.push(['e-mail', notifyCabinet(lead)]);
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) channels.push(['webhook', sendWebhook(webhook, record)]);

  if (channels.length === 0) {
    // Rien de branché : rien n'est transmis. Le journal ne contient aucune donnée personnelle.
    console.warn(`[lead] Aucun canal configuré : demande « ${lead.kind} » depuis ${lead.source} non transmise.`);
    // En production, le visiteur voit le message d'échec et le numéro de téléphone : aucune demande n'est perdue en silence.
    const demo = process.env.LEAD_DEMO_MODE === 'true' || process.env.NODE_ENV !== 'production';
    if (!demo) return Response.json({ ok: false, errors: { form: 'Service indisponible.' } }, { status: 503 });
    // Mode démonstration (préversion, développement) : la demande est acceptée sans être transmise, et le formulaire l'annonce.
    return Response.json({ ok: true, demo: true });
  }

  const results = await Promise.allSettled(channels.map(([, sending]) => sending));
  results.forEach((result, index) => {
    if (result.status === 'rejected') console.error(`[lead] Canal « ${channels[index][0]} » en échec :`, result.reason instanceof Error ? result.reason.message : 'erreur');
  });
  if (results.every((result) => result.status === 'rejected')) return Response.json({ ok: false, errors: { form: 'Transmission impossible.' } }, { status: 502 });

  return Response.json({ ok: true });
}

async function sendWebhook(url: string, record: unknown): Promise<void> {
  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(record), signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Webhook HTTP ${response.status}`);
}
