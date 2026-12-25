-- Essai de lancement : personne n'a de mois d'essai avant le 1er janvier 2027 à 0 h (Paris). Ce jour-là, la tâche pg_cron
-- essai_lancement_2027 le démarre pour tous les comptes non abonnés. Après cette date, il démarre à l'inscription.
-- Appliquée le 25/12/2026 : 192 dates d'essai remises à zéro, sauvegardées dans essai_sauvegarde_20261225.
create table if not exists public.essai_sauvegarde_20261225 as
  select user_id, email, date_debut_essai, fin_essai_notifiee_at, now() as sauvegarde_at
  from public.profils_utilisateurs where date_debut_essai is not null and not coalesce(crpe_paid, false);
alter table public.essai_sauvegarde_20261225 enable row level security;
revoke all on public.essai_sauvegarde_20261225 from anon, authenticated;
update public.profils_utilisateurs set date_debut_essai = null, fin_essai_notifiee_at = null
  where date_debut_essai is not null and not coalesce(crpe_paid, false);
-- handle_new_user : date_debut_essai = date d'inscription seulement à partir du 1er janvier 2027 (voir la fonction en base :
-- case when coalesce(new.created_at, now()) >= timestamptz '2026-12-31 23:00:00+00' then coalesce(new.created_at, now()) end)
