-- PassCRPE : fin du mois d'essai signalée à Klaviyo (événement « Fin d'essai », tâche /api/cron/fin-essai), une seule fois par compte
alter table public.profils_utilisateurs
  add column if not exists fin_essai_notifiee_at timestamptz;
comment on column public.profils_utilisateurs.fin_essai_notifiee_at is 'PassCRPE : date d''envoi de l''événement Klaviyo « Fin d''essai » (null = pas encore envoyé)';
