-- Mois d'essai PassCRPE : date de début (appliquée le 2026-12-08).
-- Nouveaux inscrits : posée à la création du compte (handle_new_user). Comptes existants : posée au clic sur
-- « Commencer mon mois d'essai » dans l'app (/api/passcrpe/mois-essai). Lecture seule pour l'utilisateur (RLS : select).
alter table public.profils_utilisateurs add column if not exists date_debut_essai timestamptz;

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  -- parcours_signup : seulement « challengecopieparfaitenoel26 » (comptes créés par le challenge), sinon « passcrpe »
  insert into public.profils_utilisateurs (user_id, parcours_signup, email, prenom, nom, consent_newsletter, consent_partenaires, consent_at,
                                           annee_examen, tentatives_crpe, concours, academie, date_debut_essai)
  values (new.id,
          case when new.raw_user_meta_data->>'parcours' = 'challengecopieparfaitenoel26' then 'challengecopieparfaitenoel26' else 'passcrpe' end,
          new.email, nullif(new.raw_user_meta_data->>'prenom', ''), nullif(new.raw_user_meta_data->>'nom', ''),
          coalesce((new.raw_user_meta_data->>'consent_conseils')::boolean, false),
          coalesce((new.raw_user_meta_data->>'consent_partenaires')::boolean, false),
          (new.raw_user_meta_data->>'consent_at')::timestamptz,
          public.meta_annee_examen(new.raw_user_meta_data), public.meta_tentatives_crpe(new.raw_user_meta_data),
          nullif(left(new.raw_user_meta_data->>'concours', 120), ''), nullif(left(new.raw_user_meta_data->>'academie', 60), ''),
          coalesce(new.created_at, now()))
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
    date_debut_essai = coalesce(profils_utilisateurs.date_debut_essai, excluded.date_debut_essai);
  return new;
end;
$function$;
