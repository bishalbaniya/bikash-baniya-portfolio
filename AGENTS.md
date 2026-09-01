# Bikash Baniya Personal Website — Agent Instructions

## Mandatory First Steps
1. Read `docs/ARCHITECTURE.md` before touching any code.
2. Preserve the locked hero copy exactly.
3. Do NOT redesign without explicit instruction.

## Core Principles
- South Korea is the current chapter, NOT the achievement/climax.
- Poetry is first-class content (CMS-driven, reusable).
- Support mixed English/Nepali (Unicode Devanagari) without transliteration.
- Server Components by default; `"use client"` only where browser interaction requires it.
- No overengineering. Simple, maintainable, deliberate.
- Do NOT install dependencies without clear reason.
- Custom cursor (`enableCustomCursor` in `src/lib/features.ts`) must remain removable.
- Do NOT build future phases prematurely.

## Forbidden Patterns
- Generic portfolio/cv/saaS patterns
- `/services`, `/projects`, `/skills`, `/experience`, `/testimonials`, `/pricing` routes
- Image-based Nepali text
- Monolithic components (`components/Homepage.tsx`)
- Overuse of client components
- Redux, Zustand, or unnecessary state managers
- Bootstrap, Material UI, Chakra UI, Ant Design, shadcn as visual dependency
- jQuery, WordPress, page builders

## File Conventions
- React components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- Hooks: `useSomething.ts`
- Payload collections: clear PascalCase naming

## Phase Awareness
- Current phase: 07 (Gallery)
- Phase 08: Admin/CMS
- Do not implement Phase 08+ features unless explicitly requested.

## Responsive Rules
- Mobile-first approach. Desktop composition is editorial; mobile composition is effortless.
- Do NOT force desktop asymmetry onto small screens.
- Section spacing: mobile 64–88px, tablet 88–112px, desktop 112–160px (chapter sections larger).
- Container side padding: 24px mobile, 32px tablet, 48px desktop.
- Hero portrait: max 55vh on mobile to avoid dominating the first screen.
- Journey timeline: constrained to chapter wrapper only; Poetry Interlude and Closing excluded.
- Mobile journey: timeline on left, chapters padded so text never touches line.
- Gallery: single-column on mobile, 2-column on tablet, irregular grid on desktop.
- Gallery viewer controls: positioned for touch on mobile (p-2, right-2/left-2).
- Poetry reader: controls wrap on mobile, audio full width, previous/next stack vertically.
- Mobile menu button: minimum 44px touch target.
- Footer: compact on mobile (py-8) vs desktop (py-12).
- No horizontal overflow at 320px.
- Custom cursor: desktop only, never on touch/coarse pointer devices.
- Reduced motion: all animations disabled, functional feedback preserved.

## Brand / Identity
- Public identity uses Devanagari monogram `बि` (Noto Serif Devanagari) as favicon only
- Full name `Bikash Baniya` is the visible text identity in Header/Footer
- No Vercel/Next.js/Payload/starter branding in public UI
