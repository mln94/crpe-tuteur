-- Avis challenge (16/12/2026) : nombre de fois où la personne a déjà passé le CRPE (0, 1, 2, 3_plus).
alter table public.challenge_avis add column if not exists tentatives text;
