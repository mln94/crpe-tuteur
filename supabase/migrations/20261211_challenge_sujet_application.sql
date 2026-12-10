-- Candidats Bac + 5 : l'épreuve d'application (sujet_optionnel) est rechoisie une fois à l'ouverture du tableau de bord
alter table public.challenge_inscriptions add column if not exists sujet_application_choisi_at timestamptz;
comment on column public.challenge_inscriptions.sujet_application_choisi_at is 'Candidats Bac + 5 : date à laquelle l''épreuve d''application (sujet_optionnel) a été rechoisie sur le tableau de bord';
