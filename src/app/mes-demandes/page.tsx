import { Mail, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import { isCalendlyConfigured } from '@/lib/server/calendly';
import { details, KINDS } from '@/lib/server/describe';
import { currentUser } from '@/lib/server/session';
import { isDatabaseConfigured, listDemandes, STAGES, type Demande } from '@/lib/server/supabase';
import { changeStage, signIn, signOut } from './actions';
import { Appointments } from './Appointments';

export const metadata: Metadata = { title: 'Mes demandes', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const date = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Paris' });

function Card({ demande }: { demande: Demande }) {
  return (
    <li className={`rounded-3xl border bg-paper p-6 shadow-soft ${demande.stage === 'nouveau' ? 'border-petrol' : 'border-line'}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="text-2xl">
          {demande.prenom} {demande.nom}
        </h2>
        <p className="text-sm text-slate">
          {KINDS[demande.kind]} · {date.format(new Date(demande.created_at))}
        </p>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
        <a className="link inline-flex items-center gap-2" href={`tel:${demande.telephone}`}>
          <Phone className="size-4" aria-hidden="true" />
          {demande.telephone}
        </a>
        {demande.email && (
          <a className="link inline-flex items-center gap-2" href={`mailto:${demande.email}`}>
            <Mail className="size-4" aria-hidden="true" />
            {demande.email}
          </a>
        )}
      </p>
      <details className="mt-3">
        <summary className="cursor-pointer text-sm font-semibold text-petrol">Détails</summary>
        <dl className="mt-3 grid gap-2 text-sm">
          {[...details(demande.fields, demande.context), ['Page', demande.source]].map(([label, value]) => (
            <div key={label} className="flex flex-wrap gap-x-3">
              <dt className="text-slate">{label}</dt>
              <dd className="font-semibold whitespace-pre-line text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </details>
      <form action={changeStage} className="mt-4 flex flex-wrap items-center gap-3">
        <input type="hidden" name="id" value={demande.id} />
        <label className="sr-only" htmlFor={`stage-${demande.id}`}>
          Statut
        </label>
        <select key={demande.stage} id={`stage-${demande.id}`} name="stage" defaultValue={demande.stage} className="field w-auto">
          {Object.entries(STAGES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <button type="submit" className="btn-outline">
          Enregistrer
        </button>
      </form>
    </li>
  );
}

export default async function Page({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  if (!isDatabaseConfigured()) {
    return (
      <div className="container-page py-20">
        <h1 className="text-4xl">Mes demandes</h1>
        <p className="mt-4 text-slate">Cet espace n'est pas encore relié à la base de données.</p>
      </div>
    );
  }

  const user = await currentUser();
  if (!user) {
    const { erreur } = await searchParams;
    return (
      <div className="container-page py-20">
        <form action={signIn} className="mx-auto grid max-w-md gap-4 rounded-3xl border border-line bg-paper p-8 shadow-lift">
          <h1 className="text-3xl">Mes demandes</h1>
          <label className="grid gap-1.5 text-sm font-semibold text-ink">
            E-mail
            <input className="field" type="email" name="email" autoComplete="username" required />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold text-ink">
            Mot de passe
            <input className="field" type="password" name="password" autoComplete="current-password" required />
          </label>
          {erreur && (
            <p role="alert" className="text-sm font-medium text-danger">
              Connexion refusée. Vérifiez l'adresse et le mot de passe.
            </p>
          )}
          <button type="submit" className="btn">
            Se connecter
          </button>
        </form>
      </div>
    );
  }

  const demandes = await listDemandes();
  const waiting = demandes.filter((demande) => demande.stage === 'nouveau').length;

  return (
    <div className="container-page py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl">Mes demandes</h1>
          <p className="mt-2 text-slate">
            {demandes.length} demande{demandes.length > 1 ? 's' : ''}, dont {waiting} à rappeler.
          </p>
        </div>
        <form action={signOut}>
          <button type="submit" className="btn-outline">
            Se déconnecter
          </button>
        </form>
      </div>
      {isCalendlyConfigured() && <Appointments />}
      <h2 className="mt-10 text-2xl">Demandes reçues</h2>
      <ul className="mt-4 grid gap-4">
        {demandes.map((demande) => (
          <Card key={demande.id} demande={demande} />
        ))}
      </ul>
    </div>
  );
}
