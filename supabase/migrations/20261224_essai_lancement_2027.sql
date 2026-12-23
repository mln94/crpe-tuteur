-- Essai de lancement : le 1er janvier 2027 à 0 h (Paris), tous les comptes non abonnés commencent un mois d'essai (jusqu'au 31/01).
-- Tâche pg_cron à usage unique (se désinscrit après son passage). Klaviyo est mis à jour le même jour par /api/cron/fin-essai.
create or replace function public.essai_lancement_2027() returns void language plpgsql security definer set search_path = public as $$
begin
  insert into profils_utilisateurs (user_id)
    select u.id from auth.users u where not exists (select 1 from profils_utilisateurs p where p.user_id = u.id)
    on conflict (user_id) do nothing;
  update profils_utilisateurs
     set date_debut_essai = timestamptz '2026-12-31 23:00:00+00', fin_essai_notifiee_at = null
   where coalesce(crpe_paid, false) = false;
  perform cron.unschedule('essai_lancement_2027');
end $$;
revoke all on function public.essai_lancement_2027() from public, anon, authenticated;
select cron.schedule('essai_lancement_2027', '0 23 31 12 *', 'select public.essai_lancement_2027()');
