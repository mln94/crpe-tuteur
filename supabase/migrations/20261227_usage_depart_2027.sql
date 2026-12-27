-- Tout le monde repart à zéro au lancement (1er janvier 2027, 0 h 01 Paris = 2026-12-31 23:01 UTC), décision du 27/12/2026.
-- Appliquée sous le nom usage_depart_2027_score_questions. Les tables d'activité ne sont pas vidées : seul le calcul change.
-- 1) questions_repondues remis à vide (sauvegarde dans profils_questions_sauvegarde_20261227).
create table if not exists public.profils_questions_sauvegarde_20261227 as
  select user_id, email, questions_repondues, now() as sauvegarde_at from public.profils_utilisateurs
  where questions_repondues is not null and questions_repondues not in ('{}'::jsonb, '[]'::jsonb);
alter table public.profils_questions_sauvegarde_20261227 enable row level security;
revoke all on public.profils_questions_sauvegarde_20261227 from anon, authenticated;
update public.profils_utilisateurs set questions_repondues = '{}'::jsonb
  where questions_repondues is not null and questions_repondues not in ('{}'::jsonb, '[]'::jsonb);
-- 2) score_engagement_klaviyo : partie app (jours, exercices, quiz, examens) comptée depuis
--    greatest(now() - 30 jours, 2026-12-31 23:01 UTC). Définition complète : voir la base (pg_get_functiondef).
