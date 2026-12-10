-- Coût des corrections IA du challenge, cumulé par copie (détail par correction dans analyses[] : input_tokens, output_tokens, cout_usd)
alter table public.challenge_reponses
  add column if not exists input_tokens bigint not null default 0,
  add column if not exists output_tokens bigint not null default 0,
  add column if not exists cout_usd numeric(10,6) not null default 0;
comment on column public.challenge_reponses.input_tokens is 'Tokens d''entrée consommés par les corrections IA de cette copie (cache compris)';
comment on column public.challenge_reponses.output_tokens is 'Tokens de sortie consommés par les corrections IA de cette copie (réflexion comprise)';
comment on column public.challenge_reponses.cout_usd is 'Coût cumulé des corrections IA de cette copie, en dollars (tarifs Anthropic)';
