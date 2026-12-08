-- Offre unique PassCRPE (déc. 2026) : plus de parcours « passcrpe » / « quizcrpe ».
-- parcours_signup ne garde que « challengecopieparfaitenoel26 » (comptes créés par le challenge), sinon null.
-- (appliquée le 2026-12-08 ; sauvegarde des anciennes valeurs : logs/sauvegardes/2026-12-08-parcours-avant-suppression.json)
update public.profils_utilisateurs set parcours_signup = null where parcours_signup is distinct from 'challengecopieparfaitenoel26' and parcours_signup is not null;
update public.quiz_comptes set parcours_signup = null where parcours_signup is distinct from 'challengecopieparfaitenoel26' and parcours_signup is not null;
alter table public.profils_utilisateurs drop constraint if exists profils_utilisateurs_parcours_signup_check;
alter table public.profils_utilisateurs add constraint profils_utilisateurs_parcours_signup_check
  check (parcours_signup is null or parcours_signup = 'challengecopieparfaitenoel26');

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  -- parcours_signup : seulement « challengecopieparfaitenoel26 » (comptes créés par le challenge), sinon null
  insert into public.profils_utilisateurs (user_id, parcours_signup, email, prenom, nom, consent_newsletter, consent_partenaires, consent_at,
                                           annee_examen, tentatives_crpe, concours, academie)
  values (new.id,
          case when new.raw_user_meta_data->>'parcours' = 'challengecopieparfaitenoel26' then 'challengecopieparfaitenoel26' end,
          new.email, nullif(new.raw_user_meta_data->>'prenom', ''), nullif(new.raw_user_meta_data->>'nom', ''),
          coalesce((new.raw_user_meta_data->>'consent_conseils')::boolean, false),
          coalesce((new.raw_user_meta_data->>'consent_partenaires')::boolean, false),
          (new.raw_user_meta_data->>'consent_at')::timestamptz,
          public.meta_annee_examen(new.raw_user_meta_data), public.meta_tentatives_crpe(new.raw_user_meta_data),
          nullif(left(new.raw_user_meta_data->>'concours', 120), ''), nullif(left(new.raw_user_meta_data->>'academie', 60), ''))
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
    academie        = coalesce(excluded.academie, profils_utilisateurs.academie);
  return new;
end;
$function$;
