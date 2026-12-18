-- Examens blancs de l'app PassCRPE (onglet « Examens blancs ») : sujets blancs corrigés par l'IA, comme dans le challenge.
-- Une ligne par sujet commencé : elle compte dans le quota du compte (2 sujets inclus dans l'abonnement,
-- plus auth.users.app_metadata.examens_sujets_supplementaires). Lue et écrite uniquement par le serveur (service role).
create table if not exists public.examens_reponses (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  email text,
  sujet text not null,                        -- examen-bac3-maths-facile…
  reponses jsonb not null default '{}'::jsonb,
  analyses jsonb not null default '[]'::jsonb,
  nb_soumissions integer not null default 0,
  derniere_note numeric,
  note_definitive numeric,
  soumis_at timestamptz,
  input_tokens integer not null default 0,
  output_tokens integer not null default 0,
  cout_usd numeric not null default 0,
  commence_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, sujet)
);
create index if not exists examens_reponses_user_idx on public.examens_reponses (user_id);
alter table public.examens_reponses enable row level security;
comment on table public.examens_reponses is 'Sujets blancs commencés dans l''onglet Examens blancs de l''app PassCRPE, réponses et corrections de l''IA';
