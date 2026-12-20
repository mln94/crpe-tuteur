-- Sondage « mois offert » (campagne e-mail) : quand commencer le mois offert. Une ligne par adresse (dernière réponse gardée).
create table if not exists public.sondage_mois_offert (
  id bigint generated always as identity primary key,
  email text not null unique,
  prenom text,
  nom text,
  moment text not null,   -- maintenant, pendant_fetes, apres_fetes, plus_tard, deja_commence
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.sondage_mois_offert enable row level security;
