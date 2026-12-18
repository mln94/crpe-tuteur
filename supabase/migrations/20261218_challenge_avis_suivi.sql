-- Questionnaire du challenge adaptatif : questions de suivi selon les réponses
alter table public.challenge_avis
  add column if not exists correction_detail text,   -- correction jugée trop sévère ou trop indulgente : sur quoi
  add column if not exists prochain_pourquoi text,   -- ne participerait pas à un prochain challenge : pourquoi
  add column if not exists pack_pourquoi_pas text;   -- packs de sujets peu intéressants : ce qui retient
