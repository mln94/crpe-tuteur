-- Réponses des participants au challenge « Copie Parfaite avant Noël 2026 », une ligne par personne et par sujet.
-- reponses : { "<id de question>": "texte" } ; soumis_at : dernière soumission ; écrit uniquement par le serveur (service role)
create table if not exists public.challenge_reponses (
  id uuid primary key default gen_random_uuid(),
  challenge text not null default 'copie-parfaite-noel-2026',
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null,
  sujet text not null,
  reponses jsonb not null default '{}'::jsonb,
  soumis_at timestamptz,
  nb_soumissions integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (challenge, user_id, sujet)
);
alter table public.challenge_reponses enable row level security;
