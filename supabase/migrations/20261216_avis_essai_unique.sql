-- Avis de fin d'essai (16/12/2026) : un seul formulaire pour l'application PassCRPE (Quiz CRPE compris), questions
-- orientées marketing et proposition d'appel avec rendez-vous dans le calendrier Google Agenda.
alter table public.avis_trial_passcrpe add column if not exists avis_app text;
alter table public.avis_trial_passcrpe add column if not exists fonction_utile text;
alter table public.avis_trial_passcrpe add column if not exists declencheur text;
alter table public.avis_trial_passcrpe add column if not exists prix_juste text;
alter table public.avis_trial_passcrpe add column if not exists decouverte text;
alter table public.avis_trial_passcrpe add column if not exists note_recommandation smallint;
alter table public.avis_trial_passcrpe add column if not exists accepte_appel boolean;
alter table public.avis_trial_passcrpe add column if not exists rdv_at timestamptz;
create index if not exists avis_trial_passcrpe_email_idx on public.avis_trial_passcrpe (email, created_at desc);
