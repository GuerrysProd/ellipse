// Accès à Supabase, côté serveur uniquement : la clé secrète ne doit jamais atteindre le navigateur.

export const STAGES = {
  nouveau: 'À rappeler',
  contacte: 'Rendez-vous pris',
  audit: 'Audit en cours',
  proposition: 'Proposition remise',
  gagne: 'Client',
  perdu: 'Sans suite',
} as const;

export type Stage = keyof typeof STAGES;

export interface Demande {
  id: string;
  created_at: string;
  kind: string;
  stage: Stage;
  prenom: string;
  nom: string;
  telephone: string;
  email: string | null;
  fields: Record<string, string>;
  context: Record<string, unknown>;
  source: string;
}

const config = () => {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, '');
  const key = process.env.SUPABASE_SECRET_KEY;
  return url && key ? { url, key } : null;
};

export const isDatabaseConfigured = () => config() !== null;

export async function supabase(path: string, init: RequestInit = {}): Promise<Response> {
  const current = config();
  if (!current) throw new Error('Supabase non configuré');
  const headers = new Headers(init.headers);
  headers.set('apikey', current.key);
  // Les anciennes clés (jetons « eyJ… ») s'envoient aussi en autorisation ; les clés « sb_secret_ » non.
  if (current.key.startsWith('eyJ')) headers.set('Authorization', `Bearer ${current.key}`);
  if (init.body) headers.set('Content-Type', 'application/json');
  return fetch(current.url + path, { ...init, headers, cache: 'no-store', signal: AbortSignal.timeout(8000) });
}

export async function insertDemande(record: Record<string, unknown>): Promise<void> {
  const response = await supabase('/rest/v1/demandes', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(record) });
  if (!response.ok) throw new Error(`Supabase HTTP ${response.status}`);
}

export async function listDemandes(): Promise<Demande[]> {
  const response = await supabase('/rest/v1/demandes?select=*&order=created_at.desc&limit=200');
  if (!response.ok) throw new Error(`Supabase HTTP ${response.status}`);
  return (await response.json()) as Demande[];
}

export async function updateStage(id: string, stage: Stage): Promise<void> {
  const response = await supabase(`/rest/v1/demandes?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({ stage, updated_at: new Date().toISOString() }),
  });
  if (!response.ok) throw new Error(`Supabase HTTP ${response.status}`);
}
