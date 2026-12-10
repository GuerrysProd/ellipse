'use client';

import { CalendarDays, Phone, PhoneCall } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { actions } from '@/content/navigation';
import { site } from '@/content/site';

/** Barre fixe en bas d'écran sur mobile : appeler, être rappelé, prendre rendez-vous. Fond uni, sans flou : Firefox pour Android la fait sinon clignoter. */
export function MobileActionBar() {
  // Barre destinée aux visiteurs : inutile dans l'espace privé du cabinet.
  if (usePathname().startsWith('/mes-demandes')) return null;
  const item = 'flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.7rem] font-semibold';
  return (
    <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 grid transform-gpu grid-cols-3 gap-1.5 rounded-3xl border border-line bg-paper p-1.5 shadow-lift lg:hidden">
      <a href={`tel:${site.phone.e164}`} className={`${item} text-ink`}>
        <Phone className="size-4.5" strokeWidth={1.8} aria-hidden="true" />
        Appeler
      </a>
      <Link href={actions.callback.href} className={`${item} text-ink`}>
        <PhoneCall className="size-4.5" strokeWidth={1.8} aria-hidden="true" />
        Être rappelé
      </Link>
      <Link href={actions.booking.href} className={`${item} bg-ink text-white`}>
        <CalendarDays className="size-4.5" strokeWidth={1.8} aria-hidden="true" />
        Rendez-vous
      </Link>
    </div>
  );
}
