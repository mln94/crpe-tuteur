-- crpe_paid et paid_at remplacées par formule (passcrpe | passcrpe_quiz = accès payant), abonnement_date_debut et date_premier_paiement.
-- À appliquer après la mise en ligne du code qui ne les lit plus.
alter table public.profils_utilisateurs_archive_2026_12 add column if not exists crpe_paid boolean, add column if not exists paid_at timestamptz;
update public.profils_utilisateurs_archive_2026_12 a set crpe_paid = p.crpe_paid, paid_at = p.paid_at
from public.profils_utilisateurs p where p.user_id = a.user_id;
alter table public.profils_utilisateurs drop column if exists crpe_paid, drop column if exists paid_at;
