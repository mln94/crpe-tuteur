-- Calendrier par quinzaines : questions de chaque thème et questions déjà vues par l'utilisateur
create or replace function public.quiz_plan_themes()
 returns table(matiere text, theme text, ordre integer, questions integer, vues integer)
 language sql stable security definer set search_path to 'public'
as $$
  select n.matiere, n.theme, min(n.ordre)::integer,
         sum(coalesce(n.nb_questions, 0))::integer,
         sum(least(coalesce(cardinality(p.vus), 0), coalesce(n.nb_questions, 0)))::integer
    from quiz_notions n
    left join quiz_progres_notions p on p.user_id = auth.uid() and p.matiere = n.matiere and p.notion = n.notion
   where auth.uid() is not null
   group by n.matiere, n.theme
   order by n.matiere, min(n.ordre)
$$;
grant execute on function public.quiz_plan_themes() to authenticated;
