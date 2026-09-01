# Bikash Baniya Personal Website — Architecture Documentation

## 1. Purpose

This is an interactive digital memoir + poetry space for Bikash Baniya, originally from Manahari, Makawanpur, Nepal. The website tells a continuing journey through education, memories, photographs, and Nepali poetry.

## 2. Storytelling Principle

South Korea is NOT framed as the ultimate achievement or climax. The journey is open and ongoing:

`Manahari → School → SEE → +2 → Leaving Home → South Korea → Still Writing`

The website feels intimate, literary, and restrained — not like a developer portfolio, CV, corporate site, or generic student portfolio.

## 3. Technology Stack

- Next.js 16.3.3 (App Router)
- TypeScript 5 (strict)
- Payload CMS 3.88.0 (in-process, same Next.js project)
- PostgreSQL via Supabase (production database hosting)
- Tailwind CSS 4
- ESLint 9
- `next/image` for media
- `next/font` for typography

Future (not yet installed):
- Motion / Framer Motion for interaction animation
- GSAP only where scroll-based storytelling genuinely requires it

## 4. Frontend / CMS Architecture

Payload CMS lives in the SAME Next.js project, not a separate repository.

Payload admin routes are genuinely wired using Payload's official Next.js integration:
- `src/app/(payload)/layout.tsx` — Payload `RootLayout` with `importMap` and `serverFunction`
- `src/app/(payload)/admin/[[...segments]]/page.tsx` — Payload `RootPage`
- `src/app/(payload)/admin/[[...segments]]/not-found.tsx` — Payload `NotFoundPage`
- `src/app/(payload)/admin/importMap.js` — Auto-generated import map for admin components
- `src/app/(payload)/api/[...slug]/route.ts` — REST API routes
- `src/app/(payload)/graphql/route.ts` — GraphQL API
- `src/app/(payload)/graphql-playground/route.ts` — GraphQL Playground
- `src/app/(payload)/custom.scss` — Admin custom styles

`next.config.ts` uses `withPayload` from `@payloadcms/next/withPayload` to handle bundler compatibility (drizzle-kit, libsql, etc.).

```
src/
  app/
    (frontend)/        # Public website routes
    (payload)/         # Payload admin and API
  components/
    layout/            # Header, Footer, Navigation, MobileMenu
    ui/                # Container, Section, Button, TextLink
    typography/        # Typography components
  features/            # Feature-isolated components
    hero/
    journey/
    poetry/
    gallery/
    notebook/
    cursor/
    motion/
  lib/                 # Utilities and config
  hooks/               # Custom React hooks
  types/               # TypeScript type definitions
  styles/              # Global styles
  collections/         # Payload collection definitions
  globals/             # Payload global definitions
```

## 5. Route Structure

Public routes (Phase 01 placeholders only):
- `/` — Home (locked hero copy)
- `/journey` — Full journey / life timeline
- `/poetry` — Poetry collection
- `/poetry/[slug]` — Individual poem / immersive reading page
- `/gallery` — Photographic fragments / memories
- `/about` — Personal introduction

Admin:
- `/admin` — Payload CMS admin

No unnecessary routes. No `/services`, `/projects`, `/skills`, `/experience`, `/testimonials`, `/pricing`.

## 6. Future Content Collections (Phase 02)

These will be defined in Payload collections later:
- `users` — Admin users
- `media` — Uploaded images and media
- `poems` — Poetry entries
- `journeyEntries` — Timeline / journey chapters
- `galleryItems` — Photographs and gallery content
- `notebookEntries` — Short thoughts, observations, mini journal entries

Future Globals:
- `profile` — Personal profile data
- `siteSettings` — Social links, SEO defaults, site identity, feature flags

## 7. Component Organization

Separation by responsibility:
- `layout/` — Structural layout components
- `ui/` — Reusable UI primitives
- `typography/` — Text and font components
- `features/` — Domain-specific feature components

Do NOT create monolithic components like `components/Homepage.tsx`.

## 8. Server vs Client Component Strategy

- Default to React Server Components
- Only add `"use client"` where actual browser interaction requires it
- Motion components will be isolated behind client boundaries
- Do NOT turn the whole application into a client-side application

## 9. Media Strategy

- All images go through Payload Media collection
- Frontend uses `next/image` with defined dimensions
- Poetry, journey, and gallery content pull from CMS
- No image-based Nepali text — all poems remain selectable Unicode
- **Storage is intentionally provider-agnostic at this stage.** Development uses local Payload media storage. Production object/image storage (e.g., Cloudflare R2, Cloudinary, S3-compatible) will be configured in a later CMS/deployment phase. Do not hardcode a storage provider now.

## 10. Animation Boundaries

- No elaborate animations during Phase 01
- Motion components isolated in `features/motion/`
- Animations load only where needed
- Do not load animation libraries globally when not required

## 11. Custom Cursor Strategy

Architectural boundary exists at `features/cursor/`.
- Controlled by `enableCustomCursor` feature flag in `src/lib/features.ts`
- Default: `true`
- Desktop/pointer devices only
- Respects `prefers-reduced-motion`
- Uses `pointer-events: none`
- Completely removable without rewriting other components
- Never force onto phones or touch devices

## 12. Accessibility Principles

- Semantic HTML
- Keyboard navigation
- Visible keyboard focus
- Meaningful alt text
- Correct heading hierarchy
- Sufficient contrast
- `prefers-reduced-motion` support
- Screen-reader friendly navigation
- No hover-only essential functionality
- Custom cursor must never replace basic accessible interaction

## 13. Performance Principles

- `next/image` with defined dimensions
- Prevent layout shift
- Lazy load below-fold images
- Prioritize only genuine above-fold hero media
- Avoid enormous JavaScript bundles
- Avoid unnecessary client components
- Server rendering / static generation where appropriate
- Optimized fonts via Next.js font handling
- No unnecessary third-party scripts

## 14. Responsive Philosophy

- Mobile-first approach
- Desktop: asymmetric editorial compositions
- Mobile: clean vertical flow
- Desktop: cursor follower, larger parallax
- Mobile: no custom cursor, reduced motion, stacked layouts
- No architectural decisions that make responsive adaptation difficult

## 15. SEO Approach

- Next.js `metadata` API for page metadata
- Canonical URLs
- Open Graph
- Twitter/social previews
- Dynamic poem and journey metadata
- Sitemap and robots (later)
- Structured page titles and descriptive URLs

## 16. Environment Variables

```
DATABASE_URL=       # Supabase PostgreSQL connection string
PAYLOAD_SECRET=     # Payload CMS secret
NEXT_PUBLIC_SITE_URL=  # Public site URL
```

Production database will be hosted on Supabase PostgreSQL. Payload remains responsible for CMS authentication and admin. Secrets never committed. `.env` is gitignored. `.env.example` contains placeholders only.

## 17. Phase Boundaries

Phase 01 (this phase): Project foundation, architecture, route structure, placeholder routes, real Payload admin integration, documentation.

Phase 02+: CMS schema, design system, final UI, animations, gallery, content population, deployment, storage provider configuration.

## 18. What Phase 01 Implemented

- Next.js 16.3.3 + TypeScript 5 + Tailwind CSS 4 + ESLint 9 scaffolded
- Payload CMS 3.88.0 integrated in-process with real admin routes
- PostgreSQL adapter configured for Supabase hosting
- `withPayload` plugin in `next.config.ts` for bundler compatibility
- Route groups organized: `(frontend)` and `(payload)`
- Real Payload admin route structure: layout, RootPage, NotFoundPage, importMap, REST API, GraphQL, GraphQL Playground
- Placeholder routes for all required public pages
- Directory architecture created
- Feature flag architecture (`enableCustomCursor`)
- `.env.example` updated for Supabase PostgreSQL
- `.env` (gitignored)
- Base metadata ("Bikash Baniya")
- Locked hero copy on homepage
- Architecture documentation (`docs/ARCHITECTURE.md`)
- AI agent instructions (`AGENTS.md`)

## 19. What MUST Wait for Phase 02+

- Payload collection schemas (Users, Media, Poems, JourneyEntries, GalleryItems, NotebookEntries)
- Payload global schemas (Profile, SiteSettings)
- Design system / color palette / typography
- Final homepage design
- Journey timeline UI
- Poetry reader UI
- Gallery UI
- Notebook interface
- Final animations
- GSAP storytelling
- Content population
- Social links configuration
- SEO content
- Sitemap / robots.txt
- Custom cursor animation implementation

## 20. Known Issues

Payload generated type CLI is temporarily blocked by an upstream ESM/Lexical compatibility issue. The project itself typechecks, lints and builds successfully. Generated types will be revisited when the upstream CLI issue is resolved or before frontend code requires them.
