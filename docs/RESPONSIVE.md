# Responsive Optimization

This document captures the responsive behavior, breakpoints, and refinement rules for the Bikash Baniya personal website.

## 1. Viewport Strategy

The site is mobile-first. Tailwind default breakpoints are used:

- Mobile: base (no prefix)
- Tablet: `sm:` (640px)
- Desktop: `md:` (768px), `lg:` (1024px), `xl:` (1280px)

Target viewports for testing:
- 320px
- 375px
- 390px
- 430px
- 768px
- 1024px
- 1280px
- 1440px

## 2. Container Behavior

`Container` component (`src/components/ui/Container.tsx`):

- Mobile padding: `px-6` (24px)
- Tablet padding: `md:px-8` (32px)
- Desktop padding: `lg:px-12` (48px)

Width variants:
- `default`: `max-w-6xl`
- `wide`: `max-w-7xl`
- `narrow`: `max-w-3xl`
- `reading`: `max-w-prose`

No content touches the viewport edge. No excessive empty space on small screens.

## 3. Section Spacing

`Section` component (`src/components/ui/Section.tsx`) spacing variants:

| Variant | Mobile | Tablet/Desktop |
| --- | --- | --- |
| compact | `py-16` (64px) | `md:py-20` (80px) |
| default | `py-20` (80px) | `md:py-28` (112px) |
| large | `py-24` (96px) | `md:py-36` (144px) |
| chapter | `py-28` (112px) | `md:py-44` (176px) |

Larger spacing is reserved for major chapter transitions only.

## 4. Typography Scale

### Hero
- Line 1: `clamp(1.875rem, 1.5rem + 1.5vw, 2.75rem)` → ~30px mobile → ~44px desktop
- Line 2: `clamp(1.75rem, 1.25rem + 1.25vw, 2.5rem)` → ~28px mobile → ~40px desktop
- Line 3: `clamp(1.5rem, 1.25rem + 0.75vw, 2rem)` → ~24px mobile → ~32px desktop

### Headings
- H1: `text-4xl sm:text-5xl` — max ~48px desktop
- H2: `text-3xl sm:text-4xl` — max ~40px desktop
- H3: `text-2xl sm:text-3xl` — max ~30px desktop
- Journey chapter headings: `text-3xl sm:text-4xl` — max ~40px desktop

### Body
- Mobile: `text-base` (16px) with `sm:text-lg` (18px)
- Desktop: 17–19px via `sm:text-lg`
- Line-height: `leading-body` (1.65–1.75)

### Poetry
- Mobile: 18–21px via `sm:text-xl`
- Desktop: 20–22px via `sm:text-2xl`
- Line-height: `leading-poetry` (1.85–2)

## 5. Header & Navigation

### Desktop
- Horizontal nav: `hidden md:flex`
- Brand left, nav right
- Sticky with `backdrop-blur-md`

### Mobile
- Brand + menu button only
- Menu button: `h-11 w-11` (44px touch target)
- Menu opens below header
- Active page indicated with underline

## 6. Mobile Menu

- Opens/closes with 200ms fade + translateY(-4px)
- Links stacked vertically with `gap-4`
- Closes after navigation
- No scroll lock
- Accessible via keyboard

## 7. Homepage Responsive Behavior

### Hero
- Mobile: text first, image second
- Portrait constrained to `max-h-[55vh]` on mobile
- `md:max-h-none` on desktop

### Manahari
- Image constrained to `max-h-[60vh]` on mobile
- `md:max-h-none` on desktop
- Text remains readable with comfortable line length

### Journey Preview
- Simplified vertical flow on mobile
- No timeline indicators that collide with text

### Featured Poetry
- Midnight Blue section with adequate horizontal padding
- No huge poem lines on mobile
- Text does not touch edges

### Leaving Home / Current Chapter
- Cooler surface reads clearly on mobile
- Subtle color difference remains visible
- Metadata and main text readable

### Poetry Preview
- Single-column on mobile
- `grid-cols-1 sm:grid-cols-2 lg:grid-cols-5` for Fragments preview
- Preserve spacing between entries

### Notebook
- Lightweight, not card-like
- Minimal padding

### About Preview
- Text first, image second on mobile (`lg:order-last`)
- Line width constrained on tablets

### Closing Statement
- "Still writing." remains centered
- Compact on mobile

## 8. Journey Page

### Timeline
- Desktop: line centered
- Mobile: line at `left: 24px`
- Chapters wrapped in `TimelineWrapper` + `journey-chapters`
- Mobile chapters have `padding-left: 56px` so text never touches timeline
- Poetry Interlude and Closing sit outside the timeline wrapper

### Chapters
- Mobile: single-column, text first then image
- Images constrained to `max-h-[50vh]` or `max-h-[60vh]` on mobile
- `md:max-h-none` on desktop
- No complicated side-by-side arrangements

### Academic Milestones
- Documentary treatment preserved
- Not turned into cards on mobile

### South Korea
- Cooler styling remains distinct on mobile
- Not exaggerated

## 9. Poetry Archive

- Single-column on mobile
- Featured poem does not become giant
- Titles wrap cleanly
- Metadata remains minimal
- Poem language/location not publicly shown (per docs)

## 10. Poem Reader

### Mobile Reading Experience
- Title width comfortable, no overflow
- Poem lines not clipped
- Stanza breaks preserved via `whiteSpace: pre-wrap`
- No horizontal overflow
- Reading controls wrap cleanly (`flex-wrap` on mobile)
- Audio controls `w-full max-w-md`
- Previous/next stack vertically (`flex-col sm:flex-row`)
- Tap targets generous

### Devanagari Poetry
- 18–21px on mobile
- Line-height 1.8–2
- Not shrunk too much

## 11. Gallery

### Desktop
- Irregular editorial grid with intentional spans
- Featured item: `lg:col-span-8`
- Secondary: `lg:col-span-4`, etc.

### Tablet
- Simplified 2-column: `sm:grid-cols-2`

### Mobile
- Single-column: `grid-cols-1`
- Featured image constrained to `max-h-[60vh]` on mobile
- Normal images: `40–60vh` max where appropriate
- Respect intrinsic aspect ratio
- Adequate gap between image, metadata, and next image

### Gallery Viewer
- Close button: `right-2 top-2` on mobile, `right-4 top-4` on desktop
- Previous/Next: `left-2 right-2` on mobile, `left-4 right-4` on desktop
- Controls padded for touch (`p-2` on mobile)
- Image max-heights:
  - Portrait: `max-h-[70vh]`
  - Wide: `max-h-[50vh]`
  - Normal: `max-h-[60vh]`
- No content goes behind controls
- No horizontal overflow at 320px

## 12. About Page

- Single-column narrow layout
- Comfortable reading width
- Text first, no forced image

## 13. Footer

- Reduced vertical padding on mobile: `py-8` vs `md:py-12`
- Simple identity text
- No visible `बि` monogram

## 14. Motion on Mobile

Reduced motion intensity:
- Smaller translations (16px → 8px in reveals)
- Less stagger
- Faster reveal timing
- Custom cursor disabled
- Image hover scale disabled
- Journey timeline line moves to left edge
- Menu uses 200ms fade + translateY

Mobile should feel faster than desktop.

## 15. Custom Cursor

- Desktop only
- Never appears on mobile, touch devices, or coarse pointer devices
- No mobile layout space allocated for it

## 16. Accessibility

- Tap targets ≥ 44px
- Focus visibility maintained (`2px solid var(--focus)`, `2px` offset)
- Heading hierarchy preserved
- Contrast sufficient
- Menu keyboard behavior intact
- Dialog (lightbox) keyboard accessible
- Poem controls accessible
- No hover-only required information

## 17. Overflow Prevention

Audited for:
- Fixed widths
- `min-width`
- Large absolute offsets
- `translate` values
- `nowrap`
- Oversized decorative elements

No horizontal scrolling at 320px.

## 18. Z-Index Hierarchy

Simple hierarchy:
- Custom cursor: `z-[9999]`
- Gallery viewer: `z-50`
- Sticky Header: `z-50`
- Mobile menu: below header
- Content: default

No arbitrary high z-index values.

## 19. Safe Area

Header and mobile menu use standard padding. No notch-specific overengineering.

## 20. Implementation Files

Key responsive changes:
- `src/components/ui/Section.tsx` — Updated spacing tokens
- `src/components/ui/Container.tsx` — Existing responsive padding
- `src/components/layout/Header.tsx` — Sticky, active nav
- `src/components/layout/MobileMenu.tsx` — 44px touch target
- `src/components/layout/Footer.tsx` — Reduced mobile padding
- `src/features/home/HomeHero.tsx` — Mobile portrait max-height
- `src/features/home/AboutPreview.tsx` — Responsive order
- `src/features/home/FragmentsPreview.tsx` — Mobile single-column
- `src/features/journey/ChapterManahari.tsx` — Mobile image max-height
- `src/features/journey/ChapterSchool.tsx` — Mobile image max-height
- `src/features/journey/GrowingYears.tsx` — Mobile image max-height
- `src/features/journey/KoreaChapter.tsx` — Mobile image max-height
- `src/features/journey/TimelineWrapper.tsx` — Constrained timeline
- `src/app/(frontend)/journey/page.tsx` — Timeline wrapper + mobile padding
- `src/app/globals.css` — Journey chapter padding, timeline positioning
- `src/features/poetry/PoemReader.tsx` — Wrapped controls
- `src/features/gallery/FeaturedFragment.tsx` — Mobile max-height
- `src/features/gallery/GalleryViewer.tsx` — Mobile-safe control positioning
- `src/app/(frontend)/about/page.tsx` — Basic responsive layout
