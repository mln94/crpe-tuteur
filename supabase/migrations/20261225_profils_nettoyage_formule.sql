-- Nettoyage de profils_utilisateurs (25/12/2026) : tout est en abonnement mensuel, plus de test de positionnement,
-- plus de paiement unique ni d'offre 7 jours. Les colonnes retirées sont d'abord copiées dans profils_utilisateurs_archive_2026_12.
-- Nouvelles colonnes, mêmes valeurs que les propriétés Klaviyo :
--   formule            : essai | passcrpe | passcrpe_quiz | aucune (remplace quizcrpe_paye : accès au quiz = passcrpe_quiz)
--   abonnement_statut  : abonne | resilie | aucun

-- 1. Archive
create table if not exists public.profils_utilisateurs_archive_2026_12 as
select user_id, email, quizcrpe_paye, quizcrpe_paye_at, paypal_ref_quizcrpe, paypal_ref_passcrpe, trial_ended_at, passcrpe_trial,
       test_positionnement_realise, test_positionnement_at, note_positionnement, reponses_positionnement,
       lien_rapport_positionnement, lien_rapport_expire_at, passcrpe_offre7_activee_at, passcrpe_offre7_jours,
       email_verified, email_verified_at, now() as archive_le
from public.profils_utilisateurs;
alter table public.profils_utilisateurs_archive_2026_12 enable row level security; -- aucune politique : serveur seulement

-- 2. Formule et statut d'abonnement
alter table public.profils_utilisateurs
  add column if not exists formule text not null default 'aucune'
    check (formule in ('essai', 'passcrpe', 'passcrpe_quiz', 'aucune')),
  add column if not exists abonnement_statut text not null default 'aucun'
    check (abonnement_statut in ('abonne', 'resilie', 'aucun'));

with acces as (
  select a.user_id,
         bool_or(a.statut = 'ACTIVE') as en_cours,
         bool_or(a.statut in ('CANCELLED', 'EXPIRED')) as resilie,
         bool_or((a.statut = 'ACTIVE' or (a.statut = 'CANCELLED' and a.acces_jusqu_au > now())) and a.formule = 'passcrpe_quiz') as quiz,
         bool_or(a.statut = 'ACTIVE' or (a.statut = 'CANCELLED' and a.acces_jusqu_au > now())) as donne_acces
  from public.abonnements a group by a.user_id)
update public.profils_utilisateurs p set
  formule = case
    when coalesce(ac.quiz, false) or p.quizcrpe_paye then 'passcrpe_quiz'
    when coalesce(ac.donne_acces, false) or p.crpe_paid then 'passcrpe'
    when p.date_debut_essai + interval '30 days' > now() then 'essai'
    else 'aucune' end,
  abonnement_statut = case when ac.en_cours then 'abonne' when ac.resilie then 'resilie' else 'aucun' end
from public.profils_utilisateurs p2 left join acces ac on ac.user_id = p2.user_id
where p2.user_id = p.user_id;

-- 3. Parcours d'inscription : tous les challenges (le challenge de janvier était enregistré « passcrpe »)
alter table public.profils_utilisateurs drop constraint if exists profils_utilisateurs_parcours_signup_check;
alter table public.profils_utilisateurs add constraint profils_utilisateurs_parcours_signup_check
  check (parcours_signup is null or parcours_signup = 'passcrpe' or parcours_signup ~ '^challenge[a-z0-9]+$');
update public.profils_utilisateurs p set parcours_signup = u.raw_user_meta_data->>'parcours'
from auth.users u
where u.id = p.user_id and u.raw_user_meta_data->>'parcours' like 'challenge%'
  and p.parcours_signup is distinct from u.raw_user_meta_data->>'parcours';

create or replace function public.handle_new_user()
 returns trigger language plpgsql security definer set search_path to 'public'
as $function$
declare debut timestamptz;
begin
  -- parcours_signup : parcours du challenge qui a créé le compte (challengecopieparfaitenoel26, challengerentreejanvier27…), sinon « passcrpe »
  -- date_debut_essai : le mois d'essai démarre à l'inscription, mais pas avant le 1er janvier 2027 (essai de lancement)
  debut := case when coalesce(new.created_at, now()) >= timestamptz '2026-12-31 23:00:00+00' then coalesce(new.created_at, now()) end;
  insert into public.profils_utilisateurs (user_id, parcours_signup, email, prenom, nom, consent_newsletter, consent_partenaires, consent_at,
                                           annee_examen, tentatives_crpe, concours, academie, date_debut_essai, formule)
  values (new.id,
          case when new.raw_user_meta_data->>'parcours' ~ '^challenge[a-z0-9]+$' then new.raw_user_meta_data->>'parcours' else 'passcrpe' end,
          new.email, nullif(new.raw_user_meta_data->>'prenom', ''), nullif(new.raw_user_meta_data->>'nom', ''),
          coalesce((new.raw_user_meta_data->>'consent_conseils')::boolean, false),
          coalesce((new.raw_user_meta_data->>'consent_partenaires')::boolean, false),
          (new.raw_user_meta_data->>'consent_at')::timestamptz,
          public.meta_annee_examen(new.raw_user_meta_data), public.meta_tentatives_crpe(new.raw_user_meta_data),
          nullif(left(new.raw_user_meta_data->>'concours', 120), ''), nullif(left(new.raw_user_meta_data->>'academie', 60), ''),
          debut, case when debut is not null then 'essai' else 'aucune' end)
  on conflict (user_id) do update set
    email  = excluded.email,
    prenom = coalesce(excluded.prenom, profils_utilisateurs.prenom),
    nom    = coalesce(excluded.nom, profils_utilisateurs.nom),
    parcours_signup = coalesce(profils_utilisateurs.parcours_signup, excluded.parcours_signup),
    consent_newsletter  = excluded.consent_newsletter,
    consent_partenaires = excluded.consent_partenaires,
    consent_at          = excluded.consent_at,
    annee_examen    = coalesce(excluded.annee_examen, profils_utilisateurs.annee_examen),
    tentatives_crpe = coalesce(excluded.tentatives_crpe, profils_utilisateurs.tentatives_crpe),
    concours        = coalesce(excluded.concours, profils_utilisateurs.concours),
    academie        = coalesce(excluded.academie, profils_utilisateurs.academie),
    date_debut_essai = coalesce(profils_utilisateurs.date_debut_essai, excluded.date_debut_essai),
    formule = case when profils_utilisateurs.formule = 'aucune' and coalesce(profils_utilisateurs.date_debut_essai, excluded.date_debut_essai) is not null
                   then 'essai' else profils_utilisateurs.formule end;
  return new;
end;
$function$;

-- Lancement du 1er janvier : les comptes non abonnés passent aussi en formule « essai »
create or replace function public.essai_lancement_2027()
 returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  insert into profils_utilisateurs (user_id)
    select u.id from auth.users u where not exists (select 1 from profils_utilisateurs p where p.user_id = u.id)
    on conflict (user_id) do nothing;
  update profils_utilisateurs
     set date_debut_essai = timestamptz '2026-12-31 23:00:00+00', fin_essai_notifiee_at = null, formule = 'essai'
   where coalesce(crpe_paid, false) = false;
  perform cron.unschedule('essai_lancement_2027');
end $function$;

