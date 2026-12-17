-- Apply after 20261216000000_atmosphere.sql. No media objects are modified.
begin;
lock table public.memories, public.poems in share row exclusive mode;
create schema if not exists portfolio_backup;
revoke all on schema portfolio_backup from public, anon, authenticated;
create table if not exists portfolio_backup.memories_20261217 as table public.memories;
revoke all on portfolio_backup.memories_20261217 from public, anon, authenticated;

-- Keep description as the caption so the app works before and after this upgrade.
do $$
begin
  if exists (select from information_schema.columns where table_schema='public'
             and table_name='memories' and column_name='title') then
    update public.memories
       set description = coalesce(nullif(trim(title),''), nullif(trim(quote_or_thought),''))
     where nullif(trim(description),'') is null;
  end if;
end $$;
alter table public.memories drop column if exists title,
  drop column if exists date, drop column if exists quote_or_thought;

with ranked as (
  select id, row_number() over(order by display_order, id) as position
  from public.poems where homepage_featured and published
)
update public.poems set homepage_featured=false where homepage_featured and
  (not published or id in (select id from ranked where position > 3));

create or replace function public.limit_homepage_poems() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
  if not new.published then new.homepage_featured := false; end if;
  if new.homepage_featured then
    perform pg_catalog.pg_advisory_xact_lock(20261217, 3);
    if (select count(*) from public.poems where homepage_featured and published and id<>new.id) >= 3 then
      raise exception 'Deselect a homepage poem before selecting another.';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists homepage_selection on public.poems;
create trigger homepage_selection before insert or update of homepage_featured,published
on public.poems for each row execute function public.limit_homepage_poems();
commit;
