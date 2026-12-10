// Met une demande en mots, pour l'e-mail au cabinet et la page « Mes demandes ».
import { getSimulator } from '@/content/simulators';

export const KINDS: Record<string, string> = {
  rappel: 'Demande de rappel',
  contact: 'Message de contact',
  audit: "Demande d'audit",
  simulation: 'Simulation',
};

const SLOTS: Record<string, string> = { matin: 'Le matin', midi: 'Entre midi et deux', 'apres-midi': "L'après-midi" };

/** Détails propres à la demande : créneau, sujet, message, réponses au simulateur. */
export function details(fields: Record<string, string>, context: Record<string, unknown>): [string, string][] {
  const lines: [string, string][] = [];
  if (fields.creneau) lines.push(['Créneau souhaité', SLOTS[fields.creneau] ?? fields.creneau]);
  if (fields.sujet) lines.push(['Sujet', fields.sujet]);
  if (fields.contrats) lines.push(['Contrats à relire', fields.contrats]);
  if (fields.message) lines.push(['Message', fields.message]);

  if (typeof context.simulateur !== 'string') return lines;
  let simulator;
  try {
    simulator = getSimulator(context.simulateur);
  } catch {
    return lines;
  }
  lines.push(['Simulateur', simulator.name]);
  if (typeof context.resultat === 'string') lines.push(['Résultat affiché', context.resultat]);
  const answers = (context.reponses ?? {}) as Record<string, unknown>;
  for (const field of simulator.steps.flatMap((step) => step.fields)) {
    const answer = answers[field.id];
    if (!answer || (Array.isArray(answer) && answer.length === 0)) continue;
    const text = (Array.isArray(answer) ? answer : [answer]).map((value) => field.options?.find((option) => option.value === value)?.label ?? String(value)).join(', ');
    lines.push([field.label, field.unit ? `${text} ${field.unit}` : text]);
  }
  return lines;
}
