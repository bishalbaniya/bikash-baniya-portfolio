-- Run on a disposable Supabase project after applying the upgrade.
begin;
insert into public.atmosphere_locations (id,name,country,latitude,longitude,elevation,timezone)
 values (-1,'Fixture','Nepal',27.717,85.32,1400,'Asia/Kathmandu');
do $$
begin
 if not public.claim_weather(-1) then raise exception 'First refresh denied'; end if;
 if public.claim_weather(-1) then raise exception 'Overlapping lease'; end if;
end $$;
insert into public.poems(title,slug,full_poem,published) values ('Fixture','test-draft-20261216','कविता',false);
set local role anon;
do $$
begin
 if exists(select from public.poems where slug='test-draft-20261216') then raise exception 'Draft visible'; end if;
 if has_table_privilege('public.poems','insert') or has_table_privilege('public.profile','truncate')
 then raise exception 'Unexpected write permissions'; end if;
 if has_schema_privilege('portfolio_backup','usage') then raise exception 'Backup exposed'; end if;
end $$;
set local role authenticated;
select set_config('request.jwt.claims','{"role":"authenticated","app_metadata":{}}',true);
do $$
begin
 update public.poems set published=true where slug='test-draft-20261216';
 if found then raise exception 'Non-admin can publish'; end if;
end $$;
select set_config('request.jwt.claims','{"role":"authenticated","app_metadata":{"role":"admin"}}',true);
do $$
begin
 update public.poems set published=true where slug='test-draft-20261216';
 if not found then raise exception 'Admin cannot publish'; end if;
end $$;
do $$
declare photo uuid;
begin
 update public.poems set homepage_featured=false where homepage_featured;
 insert into public.poems(title,slug,full_poem,homepage_featured)
 select 'Selection','test-selection-'||n,'Fixture',true from generate_series(1,3) n;
 begin
   insert into public.poems(title,slug,full_poem,homepage_featured) values ('Fourth','test-fourth','Fixture',true);
   raise exception 'Fourth selection accepted';
 exception when raise_exception then
   if sqlerrm <> 'Deselect a homepage poem before selecting another.' then raise; end if;
 end;
 update public.poems set published=false where slug='test-selection-1';
 if exists(select from public.poems where slug='test-selection-1' and homepage_featured)
 then raise exception 'Draft still selected'; end if;
 update public.profile set biography='Fixture biography' where id=1;
 if not found then raise exception 'Profile update failed'; end if;
 update public.site_settings set default_music_volume=0.2 where id=1;
 if not found then raise exception 'Settings update failed'; end if;
 insert into public.languages(code,name) values('xx-test','Temporary');
 update public.poems set translations='{"en":{"title":"Test","audio_url":"https://example.org/test.mp3"}}'
 where slug='test-draft-20261216';
 insert into public.memories(image,description,published) values('https://example.org/test.jpg','Fixture',false) returning id into photo;
 perform public.feature_memories(array[photo]);
 if not exists(select from public.memories where id=photo and is_featured) then raise exception 'Photo selection failed'; end if;
 insert into public.notebook(title,slug,content,published) values('Fixture','test-note-20261216','लेख',false);
 delete from public.languages where code='xx-test';
 if not found then raise exception 'Language delete failed'; end if;
 if has_table_privilege('public.atmosphere_draft','select') then raise exception 'Draft storage exposed'; end if;
end $$;
set local role anon;
do $$
begin
 if exists(select from public.notebook where slug='test-note-20261216') or
    exists(select from public.memories where image='https://example.org/test.jpg')
 then raise exception 'Draft content exposed'; end if;
 if not exists(select from public.poems where slug='test-draft-20261216' and translations->'en'->>'title'='Test')
 then raise exception 'Published translation missing'; end if;
end $$;
rollback;
