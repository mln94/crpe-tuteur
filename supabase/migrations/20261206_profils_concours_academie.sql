-- Concours préparé et académie (métadonnées concours et academie du compte), recopiés dans profils_utilisateurs
-- comme annee_examen et tentatives_crpe : à la création du compte et à chaque mise à jour des métadonnées
-- (profil complété dans PassCRPE ou le Quiz CRPE, formulaire du challenge).
alter table public.profils_utilisateurs
  add column if not exists concours text,
  add column if not exists academie text;

create or replace function public.handle_new_user()
 returns trigger
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  insert into public.profils_utilisateurs (user_id, parcours_signup, email, prenom, nom, consent_newsletter, consent_partenaires, consent_at,
                                           annee_examen, tentatives_crpe, concours, academie)
  values (new.id,
          case when new.raw_user_meta_data->>'parcours' in ('quizcrpe', 'challengecopieparfaitenoel26') then new.raw_user_meta_data->>'parcours' else 'passcrpe' end,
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

create or replace function public.sync_profil_identite()
 returns trigger
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  update public.profils_utilisateurs set
    email  = new.email,
    prenom = coalesce(nullif(new.raw_user_meta_data->>'prenom', ''), prenom),
    nom    = coalesce(nullif(new.raw_user_meta_data->>'nom', ''), nom),
    consent_newsletter  = coalesce((new.raw_user_meta_data->>'consent_conseils')::boolean, consent_newsletter),
    consent_partenaires = coalesce((new.raw_user_meta_data->>'consent_partenaires')::boolean, consent_partenaires),
    consent_at          = coalesce((new.raw_user_meta_data->>'consent_at')::timestamptz, consent_at),
    annee_examen        = coalesce(public.meta_annee_examen(new.raw_user_meta_data), annee_examen),
    tentatives_crpe     = coalesce(public.meta_tentatives_crpe(new.raw_user_meta_data), tentatives_crpe),
    concours            = coalesce(nullif(left(new.raw_user_meta_data->>'concours', 120), ''), concours),
    academie            = coalesce(nullif(left(new.raw_user_meta_data->>'academie', 60), ''), academie)
  where user_id = new.id;
  return new;
end;
$function$;

-- Comptes existants : valeurs actuelles des métadonnées
update public.profils_utilisateurs p set
  concours        = coalesce(nullif(left(u.raw_user_meta_data->>'concours', 120), ''), p.concours),
  academie        = coalesce(nullif(left(u.raw_user_meta_data->>'academie', 60), ''), p.academie),
  annee_examen    = coalesce(public.meta_annee_examen(u.raw_user_meta_data), p.annee_examen),
  tentatives_crpe = coalesce(public.meta_tentatives_crpe(u.raw_user_meta_data), p.tentatives_crpe)
from auth.users u where u.id = p.user_id;
