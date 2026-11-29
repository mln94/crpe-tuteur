-- Résumé des notions : ajoute, par matière, le nombre de questions (questions) et de questions déjà vues (questions_vues),
-- pour afficher les questions restantes dans la barre du haut
CREATE OR REPLACE FUNCTION public.quiz_notions_resume()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with s as (
    select n.matiere, quiz_statut_notion(p) as statut, coalesce(n.nb_questions, 0) as nq,
           least(coalesce(cardinality(p.vus), 0), coalesce(n.nb_questions, 0)) as vues
      from quiz_notions n
      left join quiz_progres_notions p on p.user_id = auth.uid() and p.matiere = n.matiere and p.notion = n.notion
  ), r as (
    select n.matiere, n.notion, n.intitule, n.exemple, n.theme, p.derniere_at
      from quiz_progres_notions p join quiz_notions n on n.matiere = p.matiere and n.notion = p.notion
     where p.user_id = auth.uid() and not p.maitrise and quiz_statut_notion(p) = 'a_revoir'
     order by p.derniere_at desc nulls last limit 5
  )
  select jsonb_build_object(
    'matieres', (select jsonb_agg(jsonb_build_object('matiere', matiere, 'total', total, 'maitrisees', m, 'en_cours', c, 'a_revoir', r2,
                                                     'questions', q, 'questions_vues', v))
                   from (select matiere, count(*) total, count(*) filter (where statut = 'maitrisee') m,
                                count(*) filter (where statut = 'en_cours') c, count(*) filter (where statut = 'a_revoir') r2,
                                sum(nq) q, sum(vues) v
                           from s group by matiere) t),
    'revoir', coalesce((select jsonb_agg(to_jsonb(r) order by r.derniere_at desc nulls last) from r), '[]'::jsonb))
  where auth.uid() is not null
$function$;
