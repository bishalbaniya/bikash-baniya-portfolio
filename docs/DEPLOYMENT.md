# Deployment

Use Bun with the checked-in lockfile. Configure the same environment for the build and server.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
REVALIDATION_SECRET=
```

Only the site URL, Supabase URL and anonymous key are browser values. REVALIDATION_SECRET is optional and enables the external POST revalidation hook. Keep service and Cloudinary credentials in the server environment. The runtime needs outbound access to Supabase, Cloudinary and the Open-Meteo geocoding, archive and forecast endpoints. The build fetches Google Fonts.

## Database

Take a snapshot and rehearse on a copy. Apply `supabase/migrations/20261216000000_atmosphere.sql` once in the Supabase SQL editor before deploying. It accepts an empty Supabase project or either previous schema. The upgrade replaces policies on the six CMS tables, so review any locally added policies first. Audit any unrelated grants and default privileges inherited from that old script separately.

The upgrade runs in a transaction. It locks and copies the retired table and original profile into portfolio_backup before dropping obsolete data. It verifies row counts and avoids cascading drops. Check the backup row counts after commit. Keep the backup schema private and outside the Supabase exposed schemas. The backup contains database rows and media URLs. Cloudinary assets remain in place. To roll back a release, restore the database snapshot into a separate project, verify permissions and content, then switch application and database versions together. The archived rows alone do not restore constraints or policies.

For a project already running the atmosphere migration, apply only `supabase/migrations/20261217000000_journal.sql` after deploying the updated app. New projects use all migrations in timestamp order. No reset is needed. The second migration archives original memory rows in `portfolio_backup.memories_20261217`, retains `description` as the caption, and removes title, date and quote. It limits homepage selection to three published poems. Run the database tests on a disposable copy.

Existing poems, memories and notebook entries remain published. No sample content is loaded automatically. Back up before any reset. The migration cannot recover rows already deleted.

Apply `supabase/migrations/20270101000000_poetry_music.sql` before deploying the separate poetry volume control. In General Settings, 100% keeps the listener’s music level during recitation and 0% silences it. Existing sites start at 18%. Apply `supabase/migrations/20270101000001_narration_volume.sql` for the separate poetry voice slider, which starts at 100%.

## Administrator

Create the account in Supabase Auth. From a trusted SQL session, replace the UUID below with that account's actual ID.

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where id = 'REPLACE_WITH_ADMIN_UUID'::uuid;
```

Sign out and back in to refresh the token. The check is on app_metadata.role, never user-editable metadata. Revoke sessions when removing access and account for JWT expiry. Verify an ordinary authenticated user cannot modify tables or read drafts. Confirm the upload endpoint rejects anonymous requests.

## First release

Build with `bun run build`, then serve with `bun run start`. In Atmosphere select the city and publish. The site uses a neutral palette until publication. Allow enough function time for a cold climate lookup, including one retry. The published city coordinates are public. Use city-level locations only.

The adapter uses the [Open-Meteo free API](https://open-meteo.com/en/terms) for non-commercial use. Review quotas and obtain the appropriate provider plan before commercial use or higher traffic. Retain attribution and the CC BY 4.0 link for transformed weather and historical data. Geocoding uses GeoNames through Open-Meteo. No API key is required for the configured free endpoints.

## Search indexing

Set `NEXT_PUBLIC_SITE_URL=https://bikashbaniya.com.np` in Vercel. The site uses this canonical origin when the setting is absent or points to another host. After deploying, check that `/robots.txt` points to the public `/sitemap.xml` and that the poem URLs use the same domain. Submit the sitemap in Google Search Console for the verified domain. Inspect the homepage and a published poem to confirm Google can read their canonical URLs and text.
