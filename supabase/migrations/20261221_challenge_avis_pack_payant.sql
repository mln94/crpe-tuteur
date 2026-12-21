-- Avis challenge (21/12/2026) : intérêt pour le même service sous forme de pack payant, à faire à son rythme (pack_payant : oui, selon_prix, non).
-- La question du prix (pack_prix) n'est posée qu'à ceux qui répondent oui ou selon_prix.
alter table public.challenge_avis add column if not exists pack_payant text;
