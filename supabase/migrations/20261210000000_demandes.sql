-- Demandes reçues par le site (rappel, contact, audit, simulateurs).
-- À exécuter une fois dans le projet Supabase du cabinet (région Paris, eu-west-3), éditeur SQL.
-- Les étapes reprennent celles du dossier de conception du CRM.

create table public.demandes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  kind text not null check (kind in ('rappel', 'simulation', 'contact', 'audit')),
  stage text not null default 'nouveau' check (stage in ('nouveau', 'contacte', 'audit', 'proposition', 'gagne', 'perdu')),
  prenom text not null,
  nom text not null,
  telephone text not null,
  email text,
  fields jsonb not null default '{}',
  context jsonb not null default '{}',
  consent jsonb not null,
  source text not null default '',
  attribution jsonb not null default '{}'
);

create index demandes_created_at_idx on public.demandes (created_at desc);

-- Aucun accès public : seule la clé secrète, gardée sur le serveur du site, lit et écrit.
alter table public.demandes enable row level security;
revoke all on public.demandes from anon, authenticated;
grant select, insert, update, delete on public.demandes to service_role;
