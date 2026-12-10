import { useMemo, useSyncExternalStore } from 'react';

/** Choix de l'internaute sur les cookies soumis à son accord. Conservé dans son navigateur, jamais transmis au cabinet. */
export interface Consent {
  /** Agenda de prise de rendez-vous fourni par Calendly. */
  agenda: boolean;
  /** Mesure de fréquentation (Google Tag Manager, si un identifiant est configuré). */
  mesure: boolean;
  date: string;
}

const KEY = 'ellipse-consent';
const CHANGE = 'ellipse-consent-change';
const OPEN = 'ellipse-consent-open';
/** Un choix est redemandé au bout de six mois. */
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;

function parse(raw: string): Consent | null {
  try {
    const value = JSON.parse(raw) as Consent;
    return Date.now() - new Date(value.date).getTime() < MAX_AGE_MS ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: { agenda: boolean; mesure: boolean }) {
  const consent: Consent = { ...choice, date: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(consent));
  } catch {
    // Stockage indisponible (navigation privée stricte) : le choix vaut pour la page en cours.
  }
  memory = JSON.stringify(consent);
  window.dispatchEvent(new Event(CHANGE));
  // Mode de consentement de Google : la mesure n'est autorisée qu'avec l'accord.
  const { gtag } = window as unknown as { gtag?: (...args: unknown[]) => void };
  gtag?.('consent', 'update', { analytics_storage: choice.mesure ? 'granted' : 'denied' });
}

/** Rouvre le bandeau, depuis le lien « Gérer les cookies ». */
export const openConsentSettings = () => window.dispatchEvent(new Event(OPEN));
export const onConsentSettingsRequest = (callback: () => void) => {
  window.addEventListener(OPEN, callback);
  return () => window.removeEventListener(OPEN, callback);
};

let memory: string | null = null;
const subscribe = (callback: () => void) => {
  window.addEventListener(CHANGE, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(CHANGE, callback);
    window.removeEventListener('storage', callback);
  };
};
const snapshot = () => {
  try {
    return localStorage.getItem(KEY) ?? memory ?? 'aucun';
  } catch {
    return memory ?? 'aucun';
  }
};

/** undefined : pas encore lu (rendu serveur). null : aucun choix, ou choix expiré. */
export function useConsent(): Consent | null | undefined {
  const raw = useSyncExternalStore(subscribe, snapshot, () => 'serveur');
  return useMemo(() => (raw === 'serveur' ? undefined : raw === 'aucun' ? null : parse(raw)), [raw]);
}
