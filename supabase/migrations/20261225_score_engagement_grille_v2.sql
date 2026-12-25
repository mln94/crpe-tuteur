-- Score d'engagement (propriété Klaviyo score_engagement), grille du 25/12/2026 (onglet « Scoring » du plan tracking) :
-- éléments du calcul, par adresse e-mail. Comptes de l'app + inscrits aux challenges sans compte.
-- Fenêtre de 30 jours pour l'activité de l'app (jours actifs, exercices, quiz, examens blancs) ; le reste sans limite de date.
-- Le calcul des points est dans app.js (scoreEngagement).
drop function if exists public.score_engagement_klaviyo();
create function public.score_engagement_klaviyo()
returns table(email text, jours_30j int, exercices_30j int, quiz_questions_30j int, examens_30j int, objectif boolean,
  challenges_inscrits int, challenge_corrections int, avis_challenge int, pack_sujets_oui boolean,
  avis_essai boolean, essai_aide_concrete boolean, essai_peut_aider int, essai_continuer boolean, essai_appel boolean)
language sql stable security definer set search_path to 'public' as $$
  with emails as (
    (select distinct on (lower(trim(p.email))) lower(trim(p.email)) as email, p.user_id
      from profils_utilisateurs p where p.email is not null and trim(p.email) <> ''
      order by lower(trim(p.email)), p.created_at)
    union all
    select distinct lower(trim(c.email)), null::uuid from challenge_inscriptions c
      where c.email is not null and trim(c.email) <> ''
        and not exists (select 1 from profils_utilisateurs p2 where lower(trim(p2.email)) = lower(trim(c.email)))
  ), evts as (
    select q.user_id, q.created_at as t, coalesce(q.total, 0) as quiz, 0 as exo from quiz_series q
      where q.user_id is not null and q.created_at >= now() - interval '30 days'
    union all
    select c.user_id::uuid, c.created_at, 0, case when c.type_evenement = 'banque_correction' then 1 else 0 end
      from consommation_utilisateurs c
      where c.type_evenement in ('banque_correction', 'chat') and c.created_at >= now() - interval '30 days'
        and c.user_id ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    union all
    select s.user_id, coalesce(s.updated_at, s.jour::timestamptz), 0, 0 from serie_jours s
      where coalesce(s.exercices, 0) + coalesce(s.questions, 0) > 0 and s.jour >= (now() - interval '30 days')::date
  ), act as (
    select user_id, count(distinct (t at time zone 'Europe/Paris')::date)::int as jours, sum(quiz)::int as quiz, sum(exo)::int as exo
      from evts group by user_id
  ), exa as (
    select user_id, count(*)::int as n from examens_reponses where soumis_at >= now() - interval '30 days' group by user_id
  ), ins as (
    select lower(trim(email)) as email, count(distinct challenge)::int as n from challenge_inscriptions where email is not null group by 1
  ), cor as (
    -- chaque correction par l'IA d'une copie de challenge (une entrée de analyses), tous challenges confondus
    select lower(trim(email)) as email,
      sum(case when jsonb_typeof(analyses) = 'array' then jsonb_array_length(analyses) else 0 end)::int as n
    from challenge_reponses where email is not null group by 1
  ), avc as (
    select lower(trim(email)) as email, count(distinct challenge)::int as n,
      bool_or(pack_sujets in ('oui_beaucoup', 'plutot_oui')) as pack
    from challenge_avis where email is not null group by 1
  ), ave as (
    select lower(trim(email)) as email,
      bool_or(aide_concrete in ('beaucoup', 'un_peu')) as aide,
      max(peut_aider_note)::int as peut_aider,
      bool_or(continuer in ('oui', 'deja_abonne')) as continuer,
      bool_or(accepte_appel) as appel
    from avis_trial_passcrpe where email is not null group by 1
  )
  select e.email, coalesce(a.jours, 0), coalesce(a.exo, 0), coalesce(a.quiz, 0), coalesce(x.n, 0),
    coalesce(u.raw_user_meta_data ->> 'objectif_pct', '') <> '',
    coalesce(i.n, 0), coalesce(c.n, 0), coalesce(v.n, 0), coalesce(v.pack, false),
    ve.email is not null, coalesce(ve.aide, false), ve.peut_aider, coalesce(ve.continuer, false), coalesce(ve.appel, false)
  from emails e
  left join act a on a.user_id = e.user_id
  left join exa x on x.user_id = e.user_id
  left join auth.users u on u.id = e.user_id
  left join ins i on i.email = e.email
  left join cor c on c.email = e.email
  left join avc v on v.email = e.email
  left join ave ve on ve.email = e.email
$$;
revoke all on function public.score_engagement_klaviyo() from public, anon, authenticated;
grant execute on function public.score_engagement_klaviyo() to service_role;
