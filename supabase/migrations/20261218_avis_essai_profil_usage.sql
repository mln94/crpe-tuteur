-- Avis de fin d'essai en 3 versions selon l'utilisation pendant l'essai (flows Klaviyo régulier / occasionnel / inactif)
alter table public.avis_trial_passcrpe
  add column if not exists profil_usage text check (profil_usage in ('regulier', 'occasionnel', 'inactif')), -- version du questionnaire
  add column if not exists frein_regularite text,   -- occasionnel : ce qui a empêché de l'utiliser plus souvent
  add column if not exists raison_regularite text,  -- régulier : ce qui a donné envie de revenir
  add column if not exists relance text,            -- inactif : ce qui donnerait envie de l'essayer vraiment
  add column if not exists temoignage text,         -- régulier : témoignage
  add column if not exists temoignage_publication text;
