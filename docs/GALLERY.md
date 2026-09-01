# Bikash Baniya Personal Website — Gallery Documentation

## 1. Gallery Philosophy

The gallery is called Fragments. It presents photographs as memories, not files. Each item contains image, caption, location, date, category, related journey entry, related poem, quote/thought, featured state, and display order. Do NOT expose all metadata at once. Use only what helps the image feel meaningful.

## 2. Page Structure

1. Header
2. Gallery Intro
3. Featured Fragment
4. Editorial Gallery Composition
5. Optional Poetry/Thought Interruption
6. More Fragments
7. Quiet closing
8. Footer

## 3. Editorial Layout

Do NOT use a uniform card grid. Use CSS Grid with intentional spans on a 12-column desktop grid:

- Featured item: span 7-8 columns
- Secondary portrait: span 3-4 columns
- Wide image: span 6 columns
- Tall image: span 4 columns
- Small supporting image: span 3 columns

Tablet: 2-column simplified rhythm.
Mobile: single-column stack.

## 4. Image Placeholders

Real images are not populated yet. Use editorial placeholders with labels like Manahari, School, Family, Friends, South Korea, Places, Ordinary Day. No stock photos, no Unsplash, no fake images.

## 5. Lightbox / Viewer

Minimal lightbox with:
- Close button
- Previous/Next navigation
- Keyboard support (Escape, ArrowLeft, ArrowRight)
- Midnight Blue background
- Warm Paper foreground
- No thumbnails rail
- No social share panel
- No autoplay
- No zoom plugin

Implemented as isolated client component `GalleryViewerClient`.

## 6. Metadata Handling

Preferred visible combination:
- Small location/date metadata
- Short caption or thought

Do not create technical metadata tables.

## 7. Related Content

- Related Poem: optional quiet text link "Read the related poem"
- Related Journey Entry: optional "Part of this chapter →"
- Keep subtle. Do not duplicate Journey story inside Gallery.

## 8. First-Person Voice

Use neutral or first-person phrasing:
- "A small visual record of the places and moments that became part of my journey."
- Avoid: "Photographs from Bikash's journey."

## 9. Color Direction

- Intro: Warm Paper
- Primary gallery: Warm Paper / Soft Paper
- Viewer: Midnight Blue
- Metadata: Muted Blue
- Manahari categories: Forest accents if appropriate
- Warm Accent: tiny highlights only

## 10. Responsive Behavior

- Desktop: irregular editorial grid
- Tablet: 2-column simplified rhythm
- Mobile: single-column stack
- No horizontal masonry
- No overlapping content
- Viewer controls reachable on mobile

## 11. Performance Strategy

- `next/image` with defined dimensions
- Lazy load below-fold images
- No layout shift
- No preloading all images
- Featured image may have higher priority only if above fold

## 12. Animation

No advanced motion in Phase 07. Phase 09 handles animations. Simple CSS hover only.

## 13. CMS Alignment

Gallery UI conceptually aligns with GalleryItems fields:
- title, image, caption, location, capturedAt
- category, relatedJourneyEntry, relatedPoem
- quoteOrThought, featured, displayOrder
- SEO fields

CMS integration happens in Phase 11+.

## 14. Placeholders Awaiting Real Data

- All image sources
- All captions
- All locations
- All dates
- All quotes/thoughts
- Real CMS data pending Phase 11+
