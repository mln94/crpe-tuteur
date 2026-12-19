-- Abonnements mensuels PassCRPE (PayPal Subscriptions) : PassCRPE 39 € TTC / mois, PassCRPE + Quiz CRPE 49 € TTC / mois.
-- abonnement_plans : plans PayPal créés par /api/admin/abonnements/installer (un par formule et par prix).
-- abonnements : un abonnement PayPal par ligne, synchronisé depuis PayPal (confirmation, webhook, cron quotidien).
-- Accès : profils_utilisateurs.crpe_paid (et quizcrpe_paye pour la formule avec quiz), recalculés à chaque synchronisation.
create table if not exists public.abonnement_plans (
  formule text primary key,
  plan_id text not null,
  prix text not null,
  produit_id text,
  created_at timestamptz not null default now()
);
create table if not exists public.abonnements (
  id bigint generated always as identity primary key,
  paypal_subscription_id text not null unique,
  user_id uuid not null references auth.users (id) on delete cascade,
  formule text,
  statut text not null,                 -- APPROVAL_PENDING, ACTIVE, SUSPENDED, CANCELLED, EXPIRED (statuts PayPal)
  debut_facturation timestamptz,        -- premier prélèvement (fin de l'essai si l'abonnement est pris pendant l'essai)
  prochaine_echeance timestamptz,
  dernier_paiement_at timestamptz,
  acces_jusqu_au timestamptz,           -- fin de la période payée : l'accès reste ouvert jusque-là après une résiliation
  resilie_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists abonnements_user_idx on public.abonnements (user_id);
alter table public.abonnement_plans enable row level security;
alter table public.abonnements enable row level security;
-- Lecture de son propre abonnement (l'écriture passe uniquement par le serveur)
drop policy if exists "abonnements lecture du compte" on public.abonnements;
create policy "abonnements lecture du compte" on public.abonnements for select using (auth.uid() = user_id);
