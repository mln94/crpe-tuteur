-- Utilisation de l'app par personne, pour les propriétés Klaviyo (tâche quotidienne /api/cron/usage) :
--   pendant le mois d'essai (30 jours depuis date_debut_essai) : essai_* ;
--   sur toute l'utilisation, essai compris : jours_actifs, quiz_questions, exercices_corriges, date_derniere_activite,
--   et jours_actifs_30j (jours actifs sur les 30 derniers jours, pour l'usage actuel). Remplace les colonnes hors_essai_*.
-- Sources :
--   questions de quiz : quiz_series (total de chaque série terminée, daté) ;
--   exercices corrigés : consommation_utilisateurs, type_evenement 'banque_correction' (une ligne par correction par l'IA) ;
--   jours actifs : jours avec une série de quiz, une correction d'exercice, un échange avec le tuteur ou une activité de serie_jours.
drop function if exists public.usage_klaviyo();
create function public.usage_klaviyo()
 returns table (user_id uuid, email text, date_debut_essai timestamptz,
   essai_jours_actifs int, essai_quiz_questions int, essai_exercices_corriges int, essai_date_derniere_activite timestamptz,
   jours_actifs int, jours_actifs_30j int, quiz_questions int, exercices_corriges int, date_derniere_activite timestamptz)
 language sql
 stable
 security definer
 set search_path to 'public'
as $$
  with evts as (
    select q.user_id, q.created_at as t, coalesce(q.total, 0) as quiz, 0 as exo from quiz_series q where q.user_id is not null
    union all
    select c.user_id::uuid, c.created_at, 0, case when c.type_evenement = 'banque_correction' then 1 else 0 end
      from consommation_utilisateurs c
      where c.type_evenement in ('banque_correction', 'chat') and c.user_id ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    union all
    select s.user_id, coalesce(s.updated_at, s.jour::timestamptz), 0, 0 from serie_jours s where coalesce(s.exercices, 0) + coalesce(s.questions, 0) > 0
  ), e as (
    select p.user_id, p.email, p.date_debut_essai, v.t, v.quiz, v.exo, (v.t at time zone 'Europe/Paris')::date as jour,
      (p.date_debut_essai is not null and v.t >= p.date_debut_essai and v.t < p.date_debut_essai + interval '30 days') as dans_essai,
      (v.t >= now() - interval '30 days') as recent
    from profils_utilisateurs p left join evts v on v.user_id = p.user_id
  )
  select e.user_id, max(e.email), max(e.date_debut_essai),
    count(distinct e.jour) filter (where e.dans_essai)::int,
    coalesce(sum(e.quiz) filter (where e.dans_essai), 0)::int,
    coalesce(sum(e.exo) filter (where e.dans_essai), 0)::int,
    max(e.t) filter (where e.dans_essai),
    count(distinct e.jour)::int,
    count(distinct e.jour) filter (where e.recent)::int,
    coalesce(sum(e.quiz), 0)::int,
    coalesce(sum(e.exo), 0)::int,
    max(e.t)
  from e group by e.user_id
$$;
revoke all on function public.usage_klaviyo() from public, anon, authenticated;
grant execute on function public.usage_klaviyo() to service_role;
