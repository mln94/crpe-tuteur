-- deja_passe_crpe supprimée (2026-12-09) : doublon de tentatives_crpe (deja_passe_crpe = tentatives_crpe > 0, vérifié sur les 120 lignes).
alter table public.challenge_inscriptions drop column if exists deja_passe_crpe;
