-- PassCRPE : semaine offerte (accès complet 7 jours à partir du clic d'activation, une fois par compte)
alter table public.profils_utilisateurs
  add column if not exists passcrpe_offre7_activee_at timestamptz,
  add column if not exists passcrpe_offre7_jours jsonb not null default '[]'::jsonb;
comment on column public.profils_utilisateurs.passcrpe_offre7_activee_at is 'PassCRPE : début de la semaine offerte (clic « Profiter de ma semaine offerte » ou lien ?offre=7jours)';
comment on column public.profils_utilisateurs.passcrpe_offre7_jours is 'PassCRPE : jours (Paris, AAAA-MM-JJ) où le compte a répondu à au moins une question pendant la semaine offerte';
