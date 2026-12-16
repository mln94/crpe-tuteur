-- Avis challenge (16/12/2026) : la question du budget est remplacée par l'intérêt pour des packs de sujets blancs corrigés par l'IA,
-- enrichis régulièrement (pack_sujets), et le prix accepté pour un pack de 10 sujets d'une matière (pack_prix).
-- La colonne budget garde les réponses déjà reçues.
alter table public.challenge_avis add column if not exists pack_sujets text;
alter table public.challenge_avis add column if not exists pack_prix text;
