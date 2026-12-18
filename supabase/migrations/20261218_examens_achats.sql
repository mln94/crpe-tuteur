-- Packs de sujets blancs corrigés (onglet Examens blancs de l'app) : achat en une fois par PayPal, sans abonnement.
-- Une ligne par commande PayPal, créée « en_attente » à la création de la commande, passée « paye » à la capture
-- (page ou webhook PayPal, une seule fois). Les sujets payés s'ajoutent au quota du compte, sans date limite.
create table if not exists public.examens_achats (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  email text,
  nb_sujets integer not null check (nb_sujets > 0),
  montant numeric(8,2) not null,              -- euros TTC
  remise_abonne boolean not null default false,
  statut text not null default 'en_attente' check (statut in ('en_attente', 'paye')),
  paypal_order_id text not null unique,
  paypal_capture_id text unique,
  created_at timestamptz not null default now(),
  paye_at timestamptz
);
create index if not exists examens_achats_user_idx on public.examens_achats (user_id);
alter table public.examens_achats enable row level security;
comment on table public.examens_achats is 'Packs de sujets blancs corrigés achetés dans l''app PassCRPE (PayPal, paiement unique)';
