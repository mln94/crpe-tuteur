-- Challenge : concours préparé, académie et année de passage du CRPE
alter table public.challenge_inscriptions
  add column if not exists concours text,
  add column if not exists academie text,
  add column if not exists annee_crpe text;
