-- Preuve d'acceptation des CGV (et de la renonciation au droit de rétractation) avant chaque paiement
alter table public.abonnements add column if not exists cgv_acceptees_at timestamptz;
alter table public.examens_achats add column if not exists cgv_acceptees_at timestamptz;
