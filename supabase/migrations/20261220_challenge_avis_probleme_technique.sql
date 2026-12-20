-- Avis challenge : problème technique précis, demandé quand « failli_abandonner » = technique
alter table public.challenge_avis add column if not exists probleme_technique text;
