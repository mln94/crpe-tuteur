-- Avis sur le challenge « La Copie Parfaite avant Noël » (questionnaire /avis-challenge, lien envoyé par Klaviyo).
-- Une ligne par envoi ; les propriétés Klaviyo avis_challenge_* reprennent la dernière réponse de la personne.
create table if not exists public.challenge_avis (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  challenge text not null default 'copie-parfaite-noel-2026',
  email text,
  inscrit boolean not null default false,
  note smallint not null check (note between 0 and 10),
  participation text,
  frein text,
  plus_utile text,
  progres text,
  ameliorer text,
  prochain text,
  temoignage text,
  temoignage_publication text,
  accepte_appel boolean,
  telephone text
);
create index if not exists challenge_avis_email_idx on public.challenge_avis (email);

alter table public.challenge_avis enable row level security;
drop policy if exists "Admin lit les avis du challenge" on public.challenge_avis;
create policy "Admin lit les avis du challenge" on public.challenge_avis for all
  using ((auth.jwt() ->> 'email') = 'mohamed.necib94310@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'mohamed.necib94310@gmail.com');

-- Note sur l'idée du challenge (tout le monde) ; la recommandation (note) n'est demandée qu'à ceux qui ont fait corriger une copie
alter table public.challenge_avis add column if not exists note_concept smallint check (note_concept between 0 and 10);
alter table public.challenge_avis alter column note drop not null;

-- Idées des participants pour de prochains challenges (question facultative)
alter table public.challenge_avis add column if not exists idees text;

-- Questions marketing (15/12/2026) : acquisition, motivation, difficulté, intérêt pour l'app, budget, créneau d'appel
alter table public.challenge_avis add column if not exists source text;
alter table public.challenge_avis add column if not exists motivation text;
alter table public.challenge_avis add column if not exists difficulte text;
alter table public.challenge_avis add column if not exists interet_app text;
alter table public.challenge_avis add column if not exists budget text;
alter table public.challenge_avis add column if not exists creneau_appel text;

-- L'application a-t-elle été essayée ? (remplace interet_app, 15/12/2026)
alter table public.challenge_avis add column if not exists essai_app text;

-- Date du rendez-vous d'appel pris dans le calendrier Google (envoyée par le script Apps Script)
alter table public.challenge_avis add column if not exists rdv_at timestamptz;
