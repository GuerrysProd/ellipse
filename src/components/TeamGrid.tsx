import Image from 'next/image';
import { team } from '@/content/team';

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

/** Les membres du cabinet : portrait, ou initiales tant que le portrait manque. */
export function TeamGrid({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`grid gap-5 ${compact ? '' : 'sm:grid-cols-3'}`}>
      {team.map((member, index) => (
        <li key={member.slug} data-reveal style={{ '--reveal-delay': `${index * 100}ms` } as React.CSSProperties} className={`overflow-hidden rounded-[1.75rem] border border-line bg-paper shadow-soft ${compact ? 'flex items-center gap-4 p-3' : ''}`}>
          <div className={`relative shrink-0 overflow-hidden bg-linear-to-br from-pearl to-silver ${compact ? 'size-20 rounded-2xl' : 'aspect-[4/5]'}`}>
            {member.photo ? (
              <Image src={member.photo} alt={`Portrait de ${member.name}`} fill sizes={compact ? '80px' : '(min-width: 640px) 30vw, 100vw'} className="object-cover object-[40%_25%]" />
            ) : (
              <span aria-hidden="true" className={`absolute inset-0 grid place-items-center font-serif text-petrol ${compact ? 'text-2xl' : 'text-6xl'}`}>
                {initials(member.name)}
              </span>
            )}
          </div>
          <div className={compact ? '' : 'p-5'}>
            <p className="font-serif text-2xl leading-tight font-medium text-ink">{member.name}</p>
            {member.role && <p className="mt-1 text-sm text-slate">{member.role}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
