-- Score d'engagement (propriété Klaviyo score_engagement) : éléments du calcul, par adresse e-mail.
-- Comptes de l'app + inscrits aux challenges sans compte. Fenêtre : 30 derniers jours (sauf objectif et challenges).
-- challenges : { "<slug du challenge>": 1 = inscrit, 2 = au moins un sujet corrigé }. Le calcul des points est dans app.js.
create or replace function public.score_engagement_klaviyo()
returns table(email text, jours_30j int, exercices_30j int, quiz_questions_30j int, examens_30j int, objectif boolean, challenges jsonb)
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
  ), ch as (
    select lower(trim(i.email)) as email, i.challenge,
      max(case when jsonb_typeof(r.analyses) = 'array' and jsonb_array_length(r.analyses) > 0 then 2 else 1 end) as niveau
    from challenge_inscriptions i
    left join challenge_reponses r on r.challenge = i.challenge and lower(trim(r.email)) = lower(trim(i.email))
    where i.email is not null group by 1, 2
  )
  select e.email, coalesce(a.jours, 0), coalesce(a.exo, 0), coalesce(a.quiz, 0), coalesce(x.n, 0),
    coalesce(u.raw_user_meta_data ->> 'objectif_pct', '') <> '',
    coalesce((select jsonb_object_agg(ch.challenge, ch.niveau) from ch where ch.email = e.email), '{}'::jsonb)
  from emails e
  left join act a on a.user_id = e.user_id
  left join exa x on x.user_id = e.user_id
  left join auth.users u on u.id = e.user_id
$$;
revoke all on function public.score_engagement_klaviyo() from public, anon, authenticated;
