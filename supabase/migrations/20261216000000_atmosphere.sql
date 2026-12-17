-- Standalone installation or upgrade of either supplied schema.
begin;
set local search_path = public, pg_catalog;
create schema if not exists portfolio_backup;
revoke all on schema portfolio_backup from public, anon, authenticated;
do $$
begin
  if to_regclass('public.journey') is not null then
    lock table public.journey in access exclusive mode;
    create table portfolio_backup.journey_20261216 as table public.journey;
    if (select count(*) from portfolio_backup.journey_20261216) <> (select count(*) from public.journey)
      then raise exception 'Backup count mismatch'; end if;
    drop table public.journey;
  end if;
  if to_regclass('public.profile') is not null then
    lock table public.profile in access exclusive mode;
    create table portfolio_backup.profile_20261216 as table public.profile;
  end if;
end $$;
revoke all on all tables in schema portfolio_backup from public, anon, authenticated;

-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS profile (
  id integer PRIMARY KEY DEFAULT 1,
  full_name text NOT NULL DEFAULT 'Bikash Baniya',
  short_name text,
  headline text,
  introduction text,
  biography text,
  profile_image text,
  secondary_image text,
  birth_place text DEFAULT 'Manahari, Nepal',
  location text DEFAULT 'South Korea',
  contact_email text,
  social_links jsonb default '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT profile_singleton CHECK (id = 1)
);

-- ------------------------------------------------------------------------------
-- Site Settings Table (SEO, Favicon, Audio Background)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS site_settings (
  id integer PRIMARY KEY DEFAULT 1,
  site_title text NOT NULL DEFAULT 'Bikash Baniya',
  site_description text DEFAULT 'A personal website of Bikash Baniya — poet, student, and voyager.',
  author_name text DEFAULT 'Bikash Baniya',
  favicon_url text,
  background_music_url text,
  background_music_enabled boolean DEFAULT false,
  seo_defaults jsonb DEFAULT '{
    "metaTitle": "Bikash Baniya",
    "metaDescription": "The personal website, poetry, and memories of Bikash Baniya."
  }'::jsonb,
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT settings_singleton CHECK (id = 1)
);

CREATE TABLE IF NOT EXISTS poems (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  language text NOT NULL DEFAULT 'ne',
  first_line text,
  full_poem text NOT NULL,
  cover_image text,
  audio_url text,
  written_at text,
  written_location text,
  homepage_featured boolean DEFAULT false,
  display_order integer DEFAULT 0,
  translations jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- Memories & Gallery Fragments Table (No category)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS memories (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text,
  description text,
  image text NOT NULL,
  date text,
  location text,
  quote_or_thought text,
  is_featured boolean DEFAULT false,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- Notebook Entries Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS notebook (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  content text NOT NULL,
  cover_image text,
  date text,
  location text,
  language text DEFAULT 'en',
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- Languages Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS languages (
  code text PRIMARY KEY,
  name text NOT NULL,
  native_name text,
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

alter table profile drop column if exists current_chapter_label,
 drop column if exists current_chapter_description, drop column if exists closing_statement,
 alter column social_links set default '{}'::jsonb;
update profile set social_links = social_links - array['chapter_badge','chapter_subtitle','chapter_status','chapter_sublocation','epilogue_label','epilogue_quote','epilogue_author','journey_featured_poem_id']
 where jsonb_typeof(social_links)='object';
insert into profile(id) values(1) on conflict do nothing;
alter table poems add column if not exists translations jsonb default '{}';
alter table languages add column if not exists id uuid default gen_random_uuid();
create unique index if not exists languages_id_key on languages(id);
insert into languages(code,name) values ('en','English'),('ne','नेपाली'),('ko','한국어') on conflict do nothing;

create table atmosphere_locations(
 id bigint primary key, name text not null, country text not null, region text,
 latitude double precision not null check(latitude between -90 and 90),
 longitude double precision not null check(longitude between -180 and 180),
 elevation real not null, timezone text not null
);
create table climate_profiles(
 location_id bigint primary key references atmosphere_locations, months jsonb not null check(jsonb_array_length(months)=12),
 calendar jsonb not null check(jsonb_array_length(calendar) between 1 and 12),
 created_at timestamptz default now()
);
create table weather_cache(
 location_id bigint primary key references atmosphere_locations, observation jsonb, fetched_at timestamptz,
 retry_at timestamptz not null default '-infinity'
);
create table atmosphere_draft(
 id integer primary key check(id=1), location_id bigint not null references atmosphere_locations, config jsonb not null
);
alter table site_settings
 add column if not exists site_title text default 'Bikash Baniya',
 add column if not exists site_description text,
 add column if not exists author_name text,
 add column if not exists favicon_url text,
 add column if not exists contact_email text,
 add column if not exists background_music_url text,
 add column if not exists background_music_enabled boolean default false,
 add column if not exists default_music_volume real default 0.25 check(default_music_volume between 0 and 1),
 add column if not exists seo_defaults jsonb,
 add column active_location bigint references atmosphere_locations,
 add column atmosphere jsonb;
insert into site_settings(id) values(1) on conflict do nothing;
alter table site_settings alter column seo_defaults set default '{}';
update site_settings set site_description='Poetry, memories and notes by Bikash Baniya.'
 where site_description='The personal website, journey, poetry, and memories of Bikash Baniya.';
update site_settings set seo_defaults=seo_defaults-'metaDescription'
 where seo_defaults->>'metaDescription'='The personal website, journey, poetry, and memories of Bikash Baniya.';

-- Replace permissive policies including legacy variants. Revoke TRUNCATE etc. as RLS only covers DML.
do $$
declare t text; p text; visible text;
begin
 foreach t in array array['profile','languages','poems','memories','notebook','site_settings','atmosphere_locations','climate_profiles','weather_cache','atmosphere_draft'] loop
   execute format('alter table %I enable row level security',t);
   execute format('revoke all on %I from public, anon, authenticated',t);
   execute format('grant select, insert, update, delete on %I to service_role',t);
   for p in select policyname from pg_policies where schemaname='public' and tablename=t loop
     execute format('drop policy %I on %I',p,t);
   end loop;
   if t in ('atmosphere_locations','climate_profiles','weather_cache','atmosphere_draft') then continue; end if;
   visible := 'true';
   if t in ('poems','memories','notebook') then
     execute format('alter table %I add column if not exists published boolean not null default true',t);
     visible := 'published';
   end if;
   execute format('grant select on %I to anon, authenticated',t);
   execute format('create policy reading on %I for select using (%s)',t,visible);
   execute format('grant insert, update, delete on %I to authenticated',t);
   execute format($policy$create policy management on %I for all to authenticated
     using ((select auth.jwt()->'app_metadata'->>'role')='admin')
     with check ((select auth.jwt()->'app_metadata'->>'role')='admin')$policy$,t);
 end loop;
end $$;

-- One refresher across all server instances. A failed attempt retains the last observation.
create function claim_weather(city bigint) returns boolean language sql set search_path='' as $$
 with claimed as (
   insert into public.weather_cache(location_id,retry_at) values(city,now()+interval '90 seconds')
   on conflict(location_id) do update set retry_at=excluded.retry_at
   where public.weather_cache.retry_at<=now() and
    (public.weather_cache.fetched_at is null or public.weather_cache.fetched_at<=now()-interval '12 minutes')
   returning 1
 ) select exists(select from claimed);
$$;
revoke all on function claim_weather(bigint) from public,anon,authenticated;
grant execute on function claim_weather(bigint) to service_role;

-- Keep home page ordering independent of social profiles, including legacy link arrays.
alter table site_settings add column if not exists featured_memory_ids jsonb default '[]';
update site_settings s set featured_memory_ids=p.social_links->'featured_memory_ids'
 from profile p where s.id=1 and p.id=1 and jsonb_typeof(p.social_links->'featured_memory_ids')='array';
update site_settings s set favicon_url=coalesce(s.favicon_url,p.social_links->>'favicon_url',p.social_links->>'logo_url')
 from profile p where s.id=1 and p.id=1;
create function feature_memories(ids uuid[]) returns void language plpgsql security invoker set search_path='' as $$
begin
 if (auth.jwt()->'app_metadata'->>'role') is distinct from 'admin' or ids is null or cardinality(ids)>3
   then raise exception 'Invalid selection or insufficient privileges'; end if;
 update public.site_settings set featured_memory_ids=to_jsonb(ids) where id=1;
 update public.memories set is_featured=(id=any(ids)) where is_featured is distinct from (id=any(ids));
end $$;
revoke all on function feature_memories(uuid[]) from public,anon;
grant execute on function feature_memories(uuid[]) to authenticated;
commit;
