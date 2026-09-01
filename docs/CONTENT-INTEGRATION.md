# Temporary Dummy Content Mode

## Purpose

This mode provides temporary visual content so the full website can be reviewed before real CMS content is added. Dummy content is NOT real biographical data and must be removed before production launch.

## Feature Flag

The flag is located in `src/lib/features.ts`:

```ts
export const features = {
  customCursor: true,
  useDummyContent: true,
} as const
```

## How It Works

1. CMS queries are attempted first.
2. If the CMS returns empty/unavailable data **and** `useDummyContent` is `true`, temporary dummy data is returned instead.
3. Real CMS data always takes priority. Dummy data never overrides existing content.

## Disabling Dummy Mode

Set `useDummyContent` to `false` in `src/lib/features.ts`. The site will then fall back to normal CMS/empty-state behavior.

```ts
export const features = {
  customCursor: true,
  useDummyContent: false,
} as const
```

## Dummy Data Locations

All temporary content is centralized in `src/lib/dummy-content.ts`. Do not scatter dummy data across components.

## Sections Covered

- Homepage hero, origin, journey preview, poetry preview, fragments preview, notebook preview, about, closing
- Journey page chapters
- Poetry archive and poem reader
- Gallery items
- Notebook entries
- About page biography

## Images

Dummy images are generated as neutral SVG data URLs. They are not real photographs and do not represent actual people, places, or events.

## Production Safety

- `src/lib/dummy-content.ts` logs a warning in the browser console when dummy mode is active.
- Ensure `useDummyContent` is set to `false` before final production launch.
- Do not seed dummy content into the real Payload database.

## Removal Steps

1. Set `useDummyContent: false`.
2. Delete `src/lib/dummy-content.ts`.
3. Remove dummy fallback logic from `src/lib/cms-queries.ts`.
4. Verify all pages render correctly with real CMS data or clean empty states.
