'use client';

import { Cookie } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { onConsentSettingsRequest, openConsentSettings, saveConsent, useConsent } from '@/lib/consent';

/** Bandeau de consentement : accepter et refuser sont aussi simples l'un que l'autre, comme le demande la CNIL. */
export function ConsentBanner() {
  const consent = useConsent();
  const pathname = usePathname();
  const [reopened, setReopened] = useState(false);
  const [details, setDetails] = useState(false);
  // Rien n'est coché d'avance : le consentement doit venir d'un geste de l'internaute.
  const [agenda, setAgenda] = useState(false);
  const [mesure, setMesure] = useState(false);

  useEffect(
    () =>
      onConsentSettingsRequest(() => {
        setReopened(true);
        setDetails(true);
      }),
    [],
  );
  useEffect(() => {
    if (consent) {
      setAgenda(consent.agenda);
      setMesure(consent.mesure);
    }
  }, [consent]);

  // Pas de bandeau sur l'espace privé du cabinet : il n'affiche ni agenda ni mesure à accepter, et gênerait sur téléphone.
  if (pathname.startsWith('/mes-demandes') && !reopened) return null;
  if (consent === undefined || (consent && !reopened)) return null;

  const choose = (choice: { agenda: boolean; mesure: boolean }) => {
    saveConsent(choice);
    setReopened(false);
    setDetails(false);
  };

  return (
    <div role="dialog" aria-labelledby="consent-title" className="animate-rise fixed inset-x-3 bottom-[5.5rem] z-50 rounded-3xl border border-line bg-paper p-6 shadow-lift lg:inset-x-auto lg:right-6 lg:bottom-6 lg:w-[27rem]">
      <p id="consent-title" className="flex items-center gap-2.5 font-serif text-2xl font-medium text-ink">
        <Cookie className="size-5 text-petrol" strokeWidth={1.6} aria-hidden="true" />
        Vos choix sur les cookies
      </p>
      <p className="mt-2 text-sm text-slate">
        Avec votre accord, nous affichons l'agenda de prise de rendez-vous, fourni par Calendly, et mesurons la fréquentation du site. Aucun cookie publicitaire.{' '}
        <Link href="/cookies" className="link">
          En savoir plus
        </Link>
      </p>

      {details && (
        <fieldset className="mt-4 grid gap-2.5 text-sm">
          <legend className="sr-only">Cookies soumis à votre accord</legend>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line p-3">
            <input type="checkbox" className="mt-1 size-4 accent-petrol" checked={agenda} onChange={(event) => setAgenda(event.target.checked)} />
            <span>
              <span className="block font-semibold text-ink">Agenda de prise de rendez-vous</span>
              <span className="text-slate">Calendly dépose ses propres cookies pour afficher les créneaux.</span>
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line p-3">
            <input type="checkbox" className="mt-1 size-4 accent-petrol" checked={mesure} onChange={(event) => setMesure(event.target.checked)} />
            <span>
              <span className="block font-semibold text-ink">Mesure de fréquentation</span>
              <span className="text-slate">Savoir quelles pages sont consultées, pour améliorer le site.</span>
            </span>
          </label>
        </fieldset>
      )}

      <div className="mt-5 grid grid-cols-2 gap-2">
        <button type="button" className="btn-outline min-h-11 px-4 py-2 text-sm" onClick={() => choose({ agenda: false, mesure: false })}>
          Tout refuser
        </button>
        <button type="button" className="btn min-h-11 px-4 py-2 text-sm" onClick={() => choose({ agenda: true, mesure: true })}>
          Tout accepter
        </button>
      </div>
      {details ? (
        <button type="button" className="mt-3 w-full cursor-pointer text-sm font-semibold text-petrol underline underline-offset-4" onClick={() => choose({ agenda, mesure })}>
          Enregistrer mes choix
        </button>
      ) : (
        <button type="button" className="mt-3 w-full cursor-pointer text-sm font-semibold text-petrol underline underline-offset-4" onClick={() => setDetails(true)}>
          Choisir service par service
        </button>
      )}
    </div>
  );
}

/** Lien du pied de page qui rouvre le bandeau. */
export function ConsentSettingsLink({ className = '' }: { className?: string }) {
  return (
    <button type="button" className={`cursor-pointer ${className}`} onClick={openConsentSettings}>
      Gérer les cookies
    </button>
  );
}
