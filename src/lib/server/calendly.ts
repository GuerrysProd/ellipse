// Rendez-vous pris sur l'agenda, lus en direct dans Calendly (rien n'est copié dans la base). Côté serveur uniquement.

export interface Appointment {
  id: string;
  start: string;
  title: string;
  name: string;
  email: string;
  phone: string | null;
  answers: [string, string][];
}

interface Invitee {
  name: string;
  email: string;
  status: string;
  text_reminder_number: string | null;
  questions_and_answers?: { question: string; answer: string }[];
}

const API = 'https://api.calendly.com';

export const isCalendlyConfigured = () => Boolean(process.env.CALENDLY_TOKEN);

async function read<T>(path: string): Promise<T> {
  const response = await fetch(API + path, { headers: { Authorization: `Bearer ${process.env.CALENDLY_TOKEN}` }, cache: 'no-store', signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Calendly HTTP ${response.status}`);
  return (await response.json()) as T;
}

/** Les vingt prochains rendez-vous non annulés du titulaire du jeton. */
export async function upcomingAppointments(): Promise<Appointment[]> {
  const me = await read<{ resource: { uri: string } }>('/users/me');
  const query = new URLSearchParams({ user: me.resource.uri, status: 'active', min_start_time: new Date().toISOString(), sort: 'start_time:asc', count: '20' });
  const events = await read<{ collection: { uri: string; name: string; start_time: string }[] }>(`/scheduled_events?${query}`);
  const lists = await Promise.all(
    events.collection.map(async (event) => {
      const id = event.uri.split('/').pop()!;
      const invitees = await read<{ collection: Invitee[] }>(`/scheduled_events/${id}/invitees`);
      return invitees.collection
        .filter((invitee) => invitee.status === 'active')
        .map((invitee) => ({
          id: `${id}-${invitee.email}`,
          start: event.start_time,
          title: event.name,
          name: invitee.name,
          email: invitee.email,
          phone: invitee.text_reminder_number,
          answers: (invitee.questions_and_answers ?? []).filter((item) => item.answer).map((item): [string, string] => [item.question, item.answer]),
        }));
    }),
  );
  return lists.flat();
}
