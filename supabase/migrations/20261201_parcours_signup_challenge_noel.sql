-- parcours_signup « challengecopieparfaitenoel26 » pour les comptes créés par le challenge (comme la propriété Klaviyo)
alter table public.profils_utilisateurs drop constraint profils_utilisateurs_parcours_signup_check;
alter table public.profils_utilisateurs add constraint profils_utilisateurs_parcours_signup_check
  check (parcours_signup = any (array['passcrpe'::text, 'quizcrpe'::text, 'challengecopieparfaitenoel26'::text]));

create or replace function public.handle_new_user()
 returns trigger language plpgsql security definer set search_path to 'public'
as $function$
begin
  insert into public.profils_utilisateurs (user_id, parcours_signup, email, prenom, nom, consent_newsletter, consent_partenaires, consent_at,
                                           annee_examen, tentatives_crpe)
  values (new.id,
          case when new.raw_user_meta_data->>'parcours' in ('quizcrpe', 'challengecopieparfaitenoel26') then new.raw_user_meta_data->>'parcours' else 'passcrpe' end,
          new.email, nullif(new.raw_user_meta_data->>'prenom', ''), nullif(new.raw_user_meta_data->>'nom', ''),
          coalesce((new.raw_user_meta_data->>'consent_conseils')::boolean, false),
          coalesce((new.raw_user_meta_data->>'consent_partenaires')::boolean, false),
          (new.raw_user_meta_data->>'consent_at')::timestamptz,
          public.meta_annee_examen(new.raw_user_meta_data), public.meta_tentatives_crpe(new.raw_user_meta_data))
  on conflict (user_id) do update set
    email  = excluded.email,
    prenom = coalesce(excluded.prenom, profils_utilisateurs.prenom),
    nom    = coalesce(excluded.nom, profils_utilisateurs.nom),
    parcours_signup = coalesce(profils_utilisateurs.parcours_signup, excluded.parcours_signup),
    consent_newsletter  = excluded.consent_newsletter,
    consent_partenaires = excluded.consent_partenaires,
    consent_at          = excluded.consent_at,
    annee_examen    = coalesce(excluded.annee_examen, profils_utilisateurs.annee_examen),
    tentatives_crpe = coalesce(excluded.tentatives_crpe, profils_utilisateurs.tentatives_crpe);
  return new;
end;
$function$;

update public.profils_utilisateurs p set parcours_signup = 'challengecopieparfaitenoel26'
  from auth.users u
 where u.id = p.user_id and u.raw_user_meta_data->>'parcours' = 'challengecopieparfaitenoel26'
   and p.parcours_signup is distinct from 'challengecopieparfaitenoel26';
