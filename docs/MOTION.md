# Motion & Interaction

This document captures the motion philosophy, systems, and rules for the Bikash Baniya personal website.

## 1. Philosophy

Motion creates continuity, pacing, subtle depth, chapter progression, and focus.

Motion does NOT create spectacle, distraction, sluggishness, navigation delay, or excessive JavaScript.

Guiding rule: **Nothing should move unless it helps the story.**

The website must feel:
- reactive
- alive
- responsive to movement
- subtly cinematic
- interactive
- modern

But NOT heavy. Visitors should notice the website responds to them, but after five minutes they should remember Bikash, his journey, his writing, and his photographs — not the animations.

## 2. Motion Budget

6 meaningful interaction systems:

1. Quiet sticky Header behavior
2. Section reveal system
3. Journey timeline progression
4. Poetry reveal treatment
5. Gallery image entrance/hover
6. Custom cursor (required for Phase 09)

No other animations are added.

## 3. Dependencies

No animation libraries are installed.

All motion is implemented with:
- Native CSS transitions and animations
- IntersectionObserver for scroll-based reveals
- `requestAnimationFrame` for the custom cursor with interpolation

Bundle impact is minimal.

## 4. Motion Tokens

Defined in `src/styles/tokens.css`:

- `--duration-fast`: 160ms
- `--duration-base`: 260ms
- `--duration-slow`: 500ms
- `--ease-standard`: cubic-bezier(0.4, 0, 0.2, 1)
- `--ease-soft`: cubic-bezier(0.4, 0, 0.2, 1)
- `--ease-editorial`: cubic-bezier(0.25, 0.1, 0.25, 1)

Use these tokens in CSS and Tailwind arbitrary values where possible.

## 5. Section Reveal System

A single reusable `Reveal` component (`src/components/motion/Reveal.tsx`) handles scroll-based entrance.

Behavior:
- Elements start with `opacity: 0` and `translateY(16px)`
- When they enter the viewport (threshold 0.1, rootMargin -40px), they transition to `opacity: 1` and `translateY(0)`
- Duration: 600ms with editorial easing
- Supports optional `delay` prop for stagger (max 60–100ms between related elements)
- Uses `will-change` for compositor optimization
- Disconnects observer after reveal to avoid unnecessary work

Usage:
- Applied selectively to homepage sections (Origin, Journey Preview, Featured Poetry, Leaving Home, Current Chapter, Poetry Preview, Fragments, Notebook, About)
- Applied to journey chapters
- Applied to poetry list items
- Applied to gallery items
- Manahari section uses staggered reveals: image enters first, then text with 80ms delay

Stagger limit: 60ms per item. Never make users wait.

## 6. Header Behavior

The Header is `position: sticky; top: 0`.

At page top:
- Transparent border
- Slightly transparent background (`bg-background/90`)

After scrolling > 8px:
- Solid border (`border-border`)
- Solid background (`bg-background`)
- Subtle 260ms color transition

Active navigation:
- Current page link uses `text-foreground` with a subtle underline (`underline underline-offset-4 decoration-border`)
- Inactive links use `text-foreground-muted`
- Hover transitions to `text-foreground`

Mobile menu:
- 200ms opacity + translateY(-4px) entrance animation
- No giant panel slide

## 7. Journey Timeline

A subtle vertical timeline line runs down the center of the Journey page using a CSS `::before` pseudo-element on `.journey-page`.

- 1px solid border color
- Opacity 0.6
- Left: 50% on desktop, 24px on mobile
- Hidden when `prefers-reduced-motion: reduce`

Chapter reveal:
- Each chapter enters with the `Reveal` system
- No complex scroll synchronization
- No animated progress line

Open journey node (`○`):
- Subtle pulse animation: 3s ease-in-out infinite
- Scale 1 → 1.15, opacity 0.6 → 1
- Disabled in reduced motion

Chapter indicator:
- Not implemented. The page is short enough that a sticky indicator is unnecessary.

South Korea transition:
- Section reveal and visual palette change carry the transition
- No continuous background animation
- No parallax stronger than the reveal translateY

## 8. Poetry Motion

Poetry should feel quieter than other content.

Poem reader (`/poetry/[slug]`):
- Title and metadata fade in with `Reveal` on load
- Poem body fades in with a small 80ms delay
- Footer fades in with 120ms delay
- No cinematic intro
- No forced sequence
- No word-by-word animation

Poetry list (`/poetry`):
- Each list item uses `Reveal` with optional stagger
- Featured poem reveals as a single block
- List items reveal with 60ms stagger

Reading mode transition:
- Paper ↔ Dark mode uses CSS custom properties on `:root`
- 200–300ms transition
- No flash

Copy link feedback:
- Simple opacity or color transition
- No toast framework

Previous / next navigation:
- Hover underline or 2–3px translate
- No magnetic effect

## 9. Gallery Motion

Gallery remains image-first.

Image entrance:
- Each gallery item uses `Reveal` with 60ms stagger
- `opacity` + `translateY(16px)` → visible

Image hover (desktop only):
- Scale from 1 → 1.02
- Duration: 400ms
- `overflow: hidden` on wrapper
- Disabled in reduced motion

Image sizes:
- Featured images: max visual height ~65–70vh
- Normal large images: ~50–60vh
- Portrait/supporting: smaller where composition allows
- Controlled via CSS classes in `GalleryViewer.tsx`

Lightbox viewer:
- Overlay fade + image scale from 0.98 → 1
- Duration: 200ms
- Closing: reverse
- No carousel sliding
- No elaborate shared-layout animation
- Controls use simple hover opacity/translate transitions

## 10. Custom Cursor

Required for Phase 09. Must remain removable via feature flag.

Design:
- Small outlined circle (12px default)
- Deep Ink border, Muted Blue on links/gallery
- `mix-blend-mode: difference` for visibility on all backgrounds
- `pointer-events: none`

Device rules:
- Desktop only (`pointer: fine` and `hover: hover`)
- Disabled on touch devices (`pointer: coarse`)
- Disabled when `prefers-reduced-motion: reduce`
- Controlled by `features.customCursor` in `src/lib/features.ts`

Motion:
- Uses `requestAnimationFrame` with interpolation for smooth natural lag
- Formula: `current += (target - current) * 0.15`
- Uses `transform: translate3d(...)` for compositor performance
- Single animation loop, cancelled on unmount
- No React re-renders on pointer movement

Interaction:
- Default: 12px outlined circle
- Over links/buttons: expands to ~30px (2.5x), Muted Blue border
- Over gallery images: expands to ~30px, Ink border
- Native cursor remains visible alongside custom cursor

Failure safety:
- System cursor remains usable at all times
- Custom cursor only appears after first successful pointer move
- No `cursor: none` on any element

## 11. Reduced Motion

Global handling exists in `globals.css`:

- `scroll-behavior: auto`
- All animation durations set to `0.01ms`
- All transitions disabled
- `prefers-reduced-motion: reduce` respected by:
  - Reveal system (immediate visibility)
  - Hero animations (disabled)
  - Gallery hover scale (disabled)
  - Open journey pulse (disabled)
  - Journey timeline line (hidden)
  - Viewer entrance (disabled)
  - Mobile menu (disabled)
  - Custom cursor (not rendered)

Functional feedback (hover states, focus rings, active links) remains intact.

## 12. Mobile Simplification

On mobile:
- Stagger delays remain but are lighter
- Large translations reduced
- Chapter indicator hidden
- Custom cursor disabled
- Image hover scale disabled
- Journey timeline line moves to left edge
- Menu uses 200ms fade + translateY

Mobile should feel faster than desktop.

## 13. Performance Principles

- Prefer `IntersectionObserver` over scroll listeners
- Use CSS transforms and opacity only
- Avoid animating width, height, top, left, box-shadow, filters
- Single reusable reveal observer pattern
- `will-change` used sparingly
- One `requestAnimationFrame` loop for custom cursor only
- No scroll-based parallax
- No expensive calculations per frame

## 14. Accessibility

- No content is hidden behind animation
- Keyboard navigation remains functional
- Focus states remain visible (`2px solid var(--focus)`, `2px` offset)
- Hover effects have focus equivalents where relevant
- Custom cursor never replaces keyboard focus
- Lightbox remains keyboard accessible
- Mobile menu remains accessible
- `aria-label` and semantic HTML preserved

## 15. Page Transitions

No global page transition animations.

Navigation is immediate. No route transition overlays. No fake loading screens. No page transition loaders.

## 16. Footer

Footer remains static and quiet. No animation required.

## 17. Feature Flag Strategy

Custom cursor is controlled by:
- `features.customCursor` in `src/lib/features.ts` (runtime source of truth)

To disable the custom cursor, change `customCursor: true` to `customCursor: false` in `src/lib/features.ts`.

The flag is respected by:
- `CustomCursor.tsx` (component returns null when disabled)
- CSS (cursor styles are inline on the element)

## 18. Implementation Files

Key files:
- `src/components/motion/Reveal.tsx` — Reusable scroll reveal
- `src/app/globals.css` — Motion CSS, tokens, reduced motion
- `src/components/layout/Header.tsx` — Sticky header, active nav, scroll state
- `src/components/layout/MobileMenu.tsx` — Mobile menu with transition
- `src/components/ui/TextLink.tsx` — Animated underline link
- `src/features/cursor/CustomCursor.tsx` — Required cursor follower with interpolation
- `src/app/layout.tsx` — Custom cursor inclusion
- `src/features/gallery/GalleryGrid.tsx` — Gallery reveal + hover
- `src/features/poetry/PoetryListItem.tsx` — Poetry reveal
- `src/features/poetry/PoemReader.tsx` — Reader reveal
- `src/features/journey/OpenJourney.tsx` — Open node pulse
- `src/features/gallery/GalleryViewer.tsx` — Viewer entrance
- `src/app/(frontend)/journey/page.tsx` — Journey timeline + reveals
- `src/app/(frontend)/page.tsx` — Homepage section reveals
- `src/features/home/HomeHero.tsx` — Hero portrait animation
- `src/features/home/OriginSection.tsx` — Staggered image/text reveals

## 19. Motion Intensity Levels

### Level 1 — Micro interaction
Links, buttons, cursor
~150–300ms

### Level 2 — Content reveal
Images, sections, poetry entries
~400–650ms

### Level 3 — Story progression
Journey timeline
scroll-driven / observer-driven

Do not create anything beyond these three levels.
