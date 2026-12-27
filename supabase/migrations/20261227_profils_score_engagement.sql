-- score_engagement (0 à 100) dans profils_utilisateurs, même nom et même valeur que la propriété Klaviyo (demande du 27/12/2026).
-- Calculé chaque jour par /api/cron/usage (formule scoreEngagement de app.js, éléments de score_engagement_klaviyo),
-- puis enregistré ici par score_engagement_enregistrer, en même temps que l'envoi à Klaviyo.
alter table public.profils_utilisateurs add column if not exists score_engagement integer
  check (score_engagement between 0 and 100);

create or replace function public.score_engagement_enregistrer(scores jsonb)
returns integer language sql security definer set search_path to 'public' as $$
  with s as (
    select distinct on (lower(trim(x->>'email'))) lower(trim(x->>'email')) as email, (x->>'score')::int as score
    from jsonb_array_elements(scores) x where x->>'email' is not null and x->>'score' is not null
  ), maj as (
    update profils_utilisateurs p set score_engagement = s.score
    from s where lower(trim(p.email)) = s.email and p.score_engagement is distinct from s.score
    returning 1
  )
  select count(*)::int from maj
$$;
revoke all on function public.score_engagement_enregistrer(jsonb) from public, anon, authenticated;

-- Valeur de départ (même formule que app.js)
update public.profils_utilisateurs p set score_engagement = s.score
from (
  select email, least(100, jours_30j*2 + exercices_30j*2 + quiz_questions_30j/10 + least(2, examens_30j)*8 + (case when objectif then 5 else 0 end)
    + challenges_inscrits + challenge_corrections*2 + avis_challenge + (case when pack_sujets_oui then 3 else 0 end)
    + (case when avis_essai then 1 else 0 end) + (case when essai_aide_concrete then 3 else 0 end)
    + (case when essai_peut_aider >= 8 then 5 when essai_peut_aider >= 5 then 2 else 0 end)
    + (case when essai_continuer then 10 else 0 end) + (case when essai_appel then 5 else 0 end)) as score
  from public.score_engagement_klaviyo()
) s where lower(trim(p.email)) = s.email;
