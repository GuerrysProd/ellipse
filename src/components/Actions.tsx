import { CalendarDays, PhoneCall } from 'lucide-react';
import Link from 'next/link';
import { actions } from '@/content/navigation';

interface Props {
  onDark?: boolean;
  className?: string;
}

/** Les actions du site, dans l'ordre : prendre rendez-vous, être rappelé. Les simulateurs restent accessibles dans les pages. */
export function Actions({ onDark = false, className = '' }: Props) {
  const primary = onDark ? 'btn-light' : 'btn';
  const secondary = onDark ? 'btn-glass' : 'btn-outline';
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Link href={actions.booking.href} className={primary}>
        <CalendarDays className="size-4.5" strokeWidth={1.8} aria-hidden="true" />
        {actions.booking.label}
      </Link>
      <Link href={actions.callback.href} className={secondary}>
        <PhoneCall className="size-4.5" strokeWidth={1.8} aria-hidden="true" />
        {actions.callback.label}
      </Link>
    </div>
  );
}
