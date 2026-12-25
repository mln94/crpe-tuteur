-- Date de début d'abonnement (dernier abonnement activé, gardée après résiliation), comme la propriété Klaviyo abonnement_date_debut
alter table public.profils_utilisateurs add column if not exists abonnement_date_debut timestamptz;
comment on column public.profils_utilisateurs.abonnement_date_debut is 'Date à laquelle le dernier abonnement activé a été pris (gardée après résiliation)';
update public.profils_utilisateurs p set abonnement_date_debut = a.debut
from (select user_id, max(created_at) debut from public.abonnements where statut in ('ACTIVE','SUSPENDED','CANCELLED','EXPIRED') group by user_id) a
where a.user_id = p.user_id;

-- Premier mois payé et nombre de mois payés : mêmes noms que les propriétés Klaviyo (date_premier_paiement, duree_abonnement)
alter table public.profils_utilisateurs
  add column if not exists date_premier_paiement timestamptz,
  add column if not exists duree_abonnement integer not null default 0;
update public.profils_utilisateurs p set date_premier_paiement = a.premier, duree_abonnement = a.mois
from (select user_id, min(debut_facturation) filter (where coalesce(mois_payes, 0) > 0) premier, coalesce(sum(mois_payes), 0)::int mois
      from public.abonnements group by user_id) a
where a.user_id = p.user_id;

-- Lancement du 1er janvier : l'accès payant se lit dans formule (crpe_paid supprimée)
create or replace function public.essai_lancement_2027()
 returns void language plpgsql security definer set search_path to 'public'
as $function$
begin
  insert into profils_utilisateurs (user_id)
    select u.id from auth.users u where not exists (select 1 from profils_utilisateurs p where p.user_id = u.id)
    on conflict (user_id) do nothing;
  update profils_utilisateurs
     set date_debut_essai = timestamptz '2026-12-31 23:00:00+00', fin_essai_notifiee_at = null, formule = 'essai'
   where formule not in ('passcrpe', 'passcrpe_quiz');
  perform cron.unschedule('essai_lancement_2027');
end $function$;
