alter table public.site_settings
  add column if not exists narration_volume real not null default 1
  check (narration_volume between 0 and 1);
