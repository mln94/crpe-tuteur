-- Analyses IA des copies du challenge « Copie Parfaite avant Noël 2026 » : 4 soumissions par sujet,
-- chacune renvoie une analyse courte. analyses : [{ "at": iso, "texte": markdown, "nb_repondues": n, "nb_questions": n }]
alter table public.challenge_reponses add column if not exists analyses jsonb not null default '[]'::jsonb;
