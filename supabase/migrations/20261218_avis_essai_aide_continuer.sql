-- Avis de fin d'essai (/avis-essai) : « l'application vous a-t-elle concrètement aidé(e) ? » (aide_concrete),
-- « pensez-vous que l'application peut vous aider à réussir le CRPE ? » noté de 0 à 10 au curseur (peut_aider_note ;
-- l'ancienne réponse en texte reste dans peut_aider), « souhaiteriez-vous continuer à utiliser PassCRPE ? » (continuer, déjà présente)
alter table public.avis_trial_passcrpe add column if not exists aide_concrete text;
alter table public.avis_trial_passcrpe add column if not exists peut_aider_note smallint check (peut_aider_note between 0 and 10);
alter table public.avis_trial_passcrpe add column if not exists continuer text;
