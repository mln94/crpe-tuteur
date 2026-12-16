-- Avis challenge (16/12/2026) : nouvelles questions (décision d'inscription, justesse de la correction, temps par copie,
-- risque d'abandon, durée du prochain challenge, matière du premier pack, type de correction préféré, année des écrits, mots).
-- « motivation » et « idees » ne sont plus posées : les colonnes gardent les réponses déjà reçues.
alter table public.challenge_avis add column if not exists decision text;
alter table public.challenge_avis add column if not exists correction_juste text;
alter table public.challenge_avis add column if not exists temps_copie text;
alter table public.challenge_avis add column if not exists failli_abandonner text;
alter table public.challenge_avis add column if not exists format_prochain text;
alter table public.challenge_avis add column if not exists pack_matiere text;
alter table public.challenge_avis add column if not exists correction_type text;
alter table public.challenge_avis add column if not exists annee_ecrits text;
alter table public.challenge_avis add column if not exists mot text;
