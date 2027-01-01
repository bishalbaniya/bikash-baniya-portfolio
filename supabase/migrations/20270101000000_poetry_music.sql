alter table public.site_settings
  add column if not exists poetry_music_volume real not null default 0.18
  check (poetry_music_volume between 0 and 1);
