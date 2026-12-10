-- Notes des corrections IA du challenge : note globale /20 de la dernière version, note définitive (4e version)
-- Détail par version dans analyses[] : notes par exercice, barème, note_globale
alter table public.challenge_reponses
  add column if not exists derniere_note numeric(5,2),
  add column if not exists note_definitive numeric(5,2);
comment on column public.challenge_reponses.derniere_note is 'Note globale sur 20 de la dernière version corrigée par l''IA';
comment on column public.challenge_reponses.note_definitive is 'Note globale sur 20 de la 4e et dernière version (note définitive)';
