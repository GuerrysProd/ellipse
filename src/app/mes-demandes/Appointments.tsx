import { CalendarDays, Mail, Phone } from 'lucide-react';
import { upcomingAppointments, type Appointment } from '@/lib/server/calendly';

const date = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' });

/** Rendez-vous à venir. Une panne de Calendly n'empêche pas d'afficher les demandes. */
export async function Appointments() {
  let appointments: Appointment[] | null = null;
  try {
    appointments = await upcomingAppointments();
  } catch (error) {
    console.error('[rendez-vous]', error instanceof Error ? error.message : 'erreur');
  }

  return (
    <section className="mt-8" aria-labelledby="rendez-vous">
      <h2 id="rendez-vous" className="flex items-center gap-3 text-2xl">
        <CalendarDays className="size-5 text-petrol" aria-hidden="true" />
        Rendez-vous à venir
      </h2>
      {!appointments && (
        <p role="alert" className="mt-3 text-sm font-medium text-danger">
          Les rendez-vous n'ont pas pu être lus dans Calendly. Vérifiez le jeton, ou consultez votre agenda Calendly.
        </p>
      )}
      {appointments?.length === 0 && <p className="mt-3 text-slate">Aucun rendez-vous à venir.</p>}
      <ul className="mt-4 grid gap-4">
        {appointments?.map((item) => (
          <li key={item.id} className="rounded-3xl border border-line bg-paper p-6 shadow-soft">
            <p className="font-semibold text-petrol first-letter:uppercase">
              {date.format(new Date(item.start))} · {item.title}
            </p>
            <p className="mt-1 font-serif text-2xl text-ink">{item.name}</p>
            <p className="mt-2 flex flex-wrap gap-x-6 gap-y-2 font-semibold break-all">
              {item.phone && (
                <a className="link inline-flex items-center gap-2" href={`tel:${item.phone}`}>
                  <Phone className="size-4" aria-hidden="true" />
                  {item.phone}
                </a>
              )}
              <a className="link inline-flex items-center gap-2" href={`mailto:${item.email}`}>
                <Mail className="size-4" aria-hidden="true" />
                {item.email}
              </a>
            </p>
            {item.answers.length > 0 && (
              <dl className="mt-3 grid gap-2 text-sm">
                {item.answers.map(([question, answer]) => (
                  <div key={question}>
                    <dt className="text-slate">{question}</dt>
                    <dd className="font-semibold whitespace-pre-line text-ink">{answer}</dd>
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
