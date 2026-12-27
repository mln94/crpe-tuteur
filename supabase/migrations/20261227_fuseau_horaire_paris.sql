-- Affichage des dates en heure de Paris (demande du 27/12/2026). Les instants stockés (timestamptz) ne changent pas.
-- Retour en arrière : alter database postgres set timezone to 'UTC';
alter database postgres set timezone to 'Europe/Paris';
