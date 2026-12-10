'use client';

import { CalendarDays, ExternalLink } from 'lucide-react';
import { site } from '@/content/site';
import { saveConsent, useConsent } from '@/lib/consent';

// Le bandeau du site recueille le consentement : celui de Calendly ferait doublon. Calendly ne le masque qu'avec les paramètres d'intégration.
const agendaUrl = () => `${site.bookingEvent}?embed_domain=${encodeURIComponent(window.location.host)}&embed_type=Inline&hide_gdpr_banner=1&hide_landing_page_details=1`;

/** Agenda de prise de rendez-vous, affiché en grand dès que l'internaute a accepté les cookies de Calendly. */
export function BookingEmbed() {
  const consent = useConsent();

  // Avant la lecture du choix : un emplacement de la même taille, pour que la page ne saute pas.
  if (consent === undefined) return <div aria-hidden="true" className="h-[1150px] w-full rounded-3xl border border-line bg-pearl md:h-[820px]" />;

  if (consent?.agenda) {
    return <iframe title="Agenda de prise de rendez-vous" src={agendaUrl()} className="h-[1150px] w-full rounded-3xl border border-line bg-paper shadow-lift md:h-[820px]" />;
  }

  return (
    <div className="rounded-3xl border border-line bg-paper p-7 shadow-lift sm:p-9">
      <span className="grid size-12 place-items-center rounded-full bg-pearl text-petrol ring-1 ring-line">
        <CalendarDays className="size-5" strokeWidth={1.6} aria-hidden="true" />
      </span>
      <p className="mt-5 font-serif text-3xl font-medium text-ink">Choisir un créneau</p>
      <p className="mt-2 max-w-xl text-slate">
        L'agenda est fourni par Calendly, qui dépose ses propres cookies. Il s'affiche ici dès que vous les acceptez, et restera affiché lors de vos prochaines visites.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn" onClick={() => saveConsent({ agenda: true, mesure: consent?.mesure ?? false })}>
          <CalendarDays className="size-4.5" aria-hidden="true" />
          Accepter et afficher l'agenda
        </button>
        <a className="btn-outline" href={site.bookingUrl} rel="noopener" target="_blank">
          Ouvrir dans un nouvel onglet
          <ExternalLink className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
