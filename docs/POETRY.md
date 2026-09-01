# Bikash Baniya Personal Website — Poetry Documentation

## 1. Poetry Philosophy

Poetry is not secondary content. It is one of the reasons this website exists. The poetry experience should feel worthy of the writing — like opening a personal literary archive rather than clicking a blog post.

## 2. Collection Page — `/poetry`

### Structure
1. Poetry Intro
2. Featured Poem (if any)
3. Poetry List
4. Empty state (if no poems)

### Design
- Editorial composition, not blog card grid
- Irregular alignment and spacing
- One featured item with stronger visual emphasis
- Restrained metadata display
- Warm Paper primary background

## 3. Poem Reader — `/poetry/[slug]`

### Structure
1. Back to Poetry link
2. Poem title (H1)
3. Metadata
4. Poem body
5. Optional audio control
6. Copy link
7. Author mark
8. Previous / next navigation

### Design
- Quiet reading space
- No giant blog hero image
- No sidebar
- No author card clutter
- No share toolbar
- Poem width: ~36–44rem
- Center or slightly offset

## 4. Devanagari Handling

- Use Noto Serif Devanagari for Nepali poetry
- Target body size: 20–24px desktop, 18–21px mobile
- Line-height: 1.8–2
- No bold unless original formatting requires it
- Preserve Unicode, line breaks, stanza breaks

## 5. English Poetry Typography

- Use Cormorant Garamond (display serif)
- Size: ~20–22px
- Line-height: 1.75–1.9
- Do not use Manrope as primary poem font

## 6. Reading Modes

Implemented:
- Paper: Warm Paper background + Deep Ink text
- Dark: Midnight Blue background + Warm Paper text

Reading mode applies only to poem reader context. Implemented via lightweight client component that toggles CSS custom properties on `:root`.

## 7. Audio Support

Optional `audioReading` field from CMS. If present, renders native `<audio>` controls. If absent, renders nothing. No fake audio, no waveform, no complex player.

## 8. Poem Fragments

CMS supports `fragments[]` on Poems. These are manually curated by Bikash. Do NOT auto-extract. Do NOT invent fragment lines. Poetry page may conceptually expose one fragment as an editorial interruption.

## 9. First-Person Voice

Narrative copy uses first-person framing:
- "Words written along the way."
- "my poetry"
- "poems I've written"

Neutral editorial headings are preferred when stronger.

## 10. Brand Mark

`बि` (Unicode Devanagari) acts as the compact logo/monogram.
- Rendered as text using Noto Serif Devanagari
- Used in Header and optionally Footer
- Links to home with accessible label: `Bikash Baniya — Home`
- No SVG logo, no image file, no gradient, no animation

## 11. No Framework Branding

No Vercel, Next.js, Payload, or starter-template branding appears publicly.

## 12. CMS Field Alignment

The UI supports:
- title, slug, poemType, language
- body, excerpt, fragments
- writtenAt, writtenLocation
- coverImage, audioReading
- featured, featuredOrder
- seo fields

CMS integration happens in Phase 11+.

## 13. Mobile Behavior

- Poem body readable
- No horizontal overflow
- Title scales down
- Stanza spacing preserved
- Controls do not crowd
- Previous/next stack vertically
- Monogram/header remains usable

## 14. Animation Deferred

No advanced motion in Phase 06. Phase 09 handles animations.

## 15. Placeholders Awaiting Real Data

- All poem titles
- All excerpts
- All poem body text
- All audio sources
- All written dates/locations
- All Devanagari content
