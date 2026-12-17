# Bikash Baniya

A literary website for poems, recitations, photographs and notes. Built with Next.js App Router, TypeScript, Tailwind CSS, Supabase and Cloudinary.

1. Follow [deployment and database setup](docs/DEPLOYMENT.md). Use a separate Supabase project for development.
2. Run `bun install --frozen-lockfile` and `bun run dev`.
3. Open `/admin` to edit content. Choose and publish a city in `/admin/atmosphere` to enable local light and weather.

## Checks

```sh
bun test tests
bun x tsc --noEmit
bun run lint
bun run build
bun run start
```

See [architecture](docs/ARCHITECTURE.md) and the [editor guide](docs/ADMIN-CMS.md).

On a disposable Supabase installation, run `tests/database.sql` after migration to verify draft visibility, write permissions and refresh locking. It rolls back the fixture data.
