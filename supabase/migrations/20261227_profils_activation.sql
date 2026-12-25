-- Activation (mêmes noms dans Supabase et Klaviyo), recalculée chaque nuit par /api/cron/usage :
--   activation_date   : première série de quiz envoyée ou première question posée au tuteur IA
--   activation_niveau : aucune | active | bien_active (au moins 3 jours actifs dans les 7 jours qui suivent activation_date)
-- Jours actifs : quiz, questions au tuteur IA, exercices corrigés, séries du jour (comme usage_klaviyo).
-- Comptée à partir du lancement de l'essai (1er janvier 2027, 0 h 01 Paris) : tout le monde repart de zéro.
alter table public.profils_utilisateurs
  add column if not exists activation_date timestamptz,
  add column if not exists activation_niveau text not null default 'aucune'
    check (activation_niveau in ('aucune', 'active', 'bien_active'));

create or replace function public.activation_maj()
 returns table(email text, activation_date timestamptz, activation_niveau text)
 language plpgsql security definer set search_path to 'public'
as $function$
#variable_conflict use_column
begin
  with premiers as (
    select q.user_id, q.created_at as t from quiz_series q where q.user_id is not null
    union all
    select c.user_id::uuid, c.created_at from consommation_utilisateurs c
     where c.type_evenement = 'chat' and c.user_id ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
  ), act as (
    select x.user_id, min(x.t) as debut from premiers x where x.t >= timestamptz '2026-12-31 23:01:00+00' group by x.user_id
  ), jours as (
    select q.user_id, q.created_at as t from quiz_series q where q.user_id is not null
    union all
    select c.user_id::uuid, c.created_at from consommation_utilisateurs c
     where c.type_evenement in ('chat', 'banque_correction') and c.user_id ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    union all
    select s.user_id, coalesce(s.updated_at, s.jour::timestamptz) from serie_jours s where coalesce(s.exercices, 0) + coalesce(s.questions, 0) > 0
  ), calc as (
    select a.user_id, a.debut,  -- debut est postérieur au lancement, donc les jours comptés aussi
      case when count(distinct (j.t at time zone 'Europe/Paris')::date)
                  filter (where j.t >= a.debut and j.t < a.debut + interval '7 days') >= 3
           then 'bien_active' else 'active' end as niveau
    from act a left join jours j on j.user_id = a.user_id
    group by a.user_id, a.debut
  )
  update profils_utilisateurs p
     set activation_date = c.debut, activation_niveau = c.niveau
    from calc c
   where c.user_id = p.user_id
     and (p.activation_date is distinct from c.debut or p.activation_niveau is distinct from c.niveau);

  return query
  select p.email, p.activation_date, p.activation_niveau from profils_utilisateurs p
   where p.email is not null and p.activation_date is not null;
end $function$;
revoke execute on function public.activation_maj() from public, anon, authenticated;

-- Remise à zéro avant le lancement (calculs faits sur l'historique effacés)
update public.profils_utilisateurs set activation_date = null, activation_niveau = 'aucune'
 where activation_date is not null or activation_niveau <> 'aucune';
