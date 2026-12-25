-- Suppression des colonnes retirées de profils_utilisateurs (à appliquer après la mise en ligne du code qui ne les lit plus).
-- Archive : profils_utilisateurs_archive_2026_12 (migration 20261225_profils_nettoyage_formule.sql).

-- 4. Triggers et fonctions des colonnes retirées
drop trigger if exists on_quiz_compte_change on public.quiz_comptes;
drop function if exists public.sync_profil_depuis_quiz();
drop trigger if exists profils_utilisateurs_email_verified on public.profils_utilisateurs;
drop function if exists public.profils_utilisateurs_email_verified();
drop trigger if exists on_auth_user_email_verified_profil on auth.users;
drop function if exists public.auth_user_email_verified_profil();

-- 5. Colonnes retirées
alter table public.profils_utilisateurs
  drop column if exists quizcrpe_paye, drop column if exists quizcrpe_paye_at,
  drop column if exists paypal_ref_quizcrpe, drop column if exists paypal_ref_passcrpe,
  drop column if exists trial_ended_at, drop column if exists passcrpe_trial,
  drop column if exists test_positionnement_realise, drop column if exists test_positionnement_at,
  drop column if exists note_positionnement, drop column if exists reponses_positionnement,
  drop column if exists lien_rapport_positionnement, drop column if exists lien_rapport_expire_at,
  drop column if exists passcrpe_offre7_activee_at, drop column if exists passcrpe_offre7_jours,
  drop column if exists email_verified, drop column if exists email_verified_at;
