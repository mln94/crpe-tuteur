-- Challenge : inactivité d'au moins 3 jours sur le tableau de bord.
-- derniere_connexion_dashboard_at : réécrite à chaque ouverture du tableau de bord (départ : première connexion connue).
-- relance_inactivite_at : dernier événement Klaviyo « Challenge – Inactivité 3 jours » envoyé ; un seul envoi par
-- période d'inactivité (renvoyé seulement si la personne s'est reconnectée depuis).
alter table public.challenge_inscriptions
  add column if not exists derniere_connexion_dashboard_at timestamptz,
  add column if not exists relance_inactivite_at timestamptz;

update public.challenge_inscriptions
  set derniere_connexion_dashboard_at = premiere_connexion_dashboard_at
  where derniere_connexion_dashboard_at is null and premiere_connexion_dashboard_at is not null;
