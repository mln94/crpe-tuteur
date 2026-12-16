-- Avis challenge (16/12/2026) : la question du budget est remplacée par l'intérêt pour un pack de sujets blancs corrigés par l'IA,
-- renouvelé régulièrement. La colonne budget garde les réponses déjà reçues.
alter table public.challenge_avis add column if not exists pack_sujets text;
