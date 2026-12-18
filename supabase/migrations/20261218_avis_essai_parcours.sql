-- Avis de fin d'essai (/avis-essai) : parcours adaptatif selon « l'application vous a-t-elle aidé(e) ? » et « souhaitez-vous continuer ? »
--   pourquoi_pas_aide    : « pas vraiment » → ce qui a fait qu'elle n'a pas aidé (choix ou « Autre : … »)
--   pourquoi_peu_utilise : « trop peu utilisée » → ce qui a empêché de l'utiliser (choix ou « Autre : … »)
--   detail_aide          : exemple concret (pas vraiment) ou précision sur le peu d'usage (texte)
--   raison_abonnement    : déjà abonné(e) → ce qui a décidé à s'abonner (texte)
-- « Non » à « continuer » : la raison va dans la colonne existante frein_continuer.
alter table public.avis_trial_passcrpe add column if not exists pourquoi_pas_aide text;
alter table public.avis_trial_passcrpe add column if not exists pourquoi_peu_utilise text;
alter table public.avis_trial_passcrpe add column if not exists detail_aide text;
alter table public.avis_trial_passcrpe add column if not exists raison_abonnement text;
