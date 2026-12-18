-- Domaines de l'épreuve écrite d'application (CRPE Bac + 3 : 3 parmi hg, sciences, arts, lv) recopiés de
-- auth.users.raw_user_meta_data.domaines dans profils_utilisateurs.domaines, tenus à jour par un trigger
-- (création du compte et chaque changement des métadonnées). Trigger nommé après on_auth_user_created
-- (ordre alphabétique) : la ligne de profils_utilisateurs existe déjà à la création du compte.
alter table public.profils_utilisateurs add column if not exists domaines text[];
comment on column public.profils_utilisateurs.domaines is 'Domaines d''application choisis (hg, sciences, arts, lv), copie de user_metadata.domaines';

create or replace function public.meta_domaines(meta jsonb)
 returns text[]
 language sql
 immutable
as $$
  select case when jsonb_typeof(meta->'domaines') = 'array' then
    (select array_agg(d order by array_position(array['hg', 'sciences', 'arts', 'lv'], d))
       from jsonb_array_elements_text(meta->'domaines') d where d in ('hg', 'sciences', 'arts', 'lv'))
  end
$$;

create or replace function public.sync_profil_domaines()
 returns trigger
 language plpgsql
 security definer
 set search_path to 'public'
as $function$
begin
  update public.profils_utilisateurs set domaines = public.meta_domaines(new.raw_user_meta_data)
  where user_id = new.id and public.meta_domaines(new.raw_user_meta_data) is not null
    and domaines is distinct from public.meta_domaines(new.raw_user_meta_data);
  return new;
end;
$function$;

drop trigger if exists on_auth_user_domaines on auth.users;
create trigger on_auth_user_domaines after insert or update of raw_user_meta_data on auth.users
  for each row execute function public.sync_profil_domaines();

-- Comptes existants
update public.profils_utilisateurs p set domaines = public.meta_domaines(u.raw_user_meta_data)
from auth.users u where u.id = p.user_id and public.meta_domaines(u.raw_user_meta_data) is not null;
