# Phase 3 Extended Report — Media Foundation, Tailwind v4 Compatibility & Poetry Experience
**Project:** Bikash Digital Journey Website  
**Date:** September 1, 2026  
**Scope:** Tailwind CSS v4 Audit & Repair, Universal Media Architecture, Next Image Runtime Stabilization, Poetry Experience & Reader Foundation.

---

## 1. Executive Summary

Phase 3 resolved technical stability issues, eliminated Next.js Image runtime conflicts (such as `fill` combined with `width`/`height` or SVG data URL issues), audited all Tailwind CSS v4 tokens and utilities, and created an immersive reading foundation for Bikash's poetry and ghazals.

### Key Milestones Achieved:
- **Tailwind v4 Complete Audit**: Full migration to Tailwind CSS v4 CSS-first configuration (`@import "tailwindcss"`, `@theme inline`), registering all design tokens and semantic color aliases (`paper`, `ink`, `sepia`, `accent`, `border`).
- **Universal Image Architecture (`src/components/media/`)**: Created `SmartImage.tsx`, `PortraitImage.tsx`, `MemoryPhoto.tsx`, and `CoverImage.tsx` to handle SVG data URLs, Cloudinary assets, and responsive Next.js Image containers without conflicting properties.
- **Dedicated Poetry Reading Foundation (`src/components/poetry/`)**: Built `PoemCard.tsx`, `PoemReader.tsx`, `PoemMeta.tsx`, and `LanguageBadge.tsx` supporting literary Devanagari & English typography with comfortable stanza line heights and audio recitation links.
- **Zero Lint, Zero TypeScript, and Clean Static Build**: Verified with 0 errors across `npx tsc --noEmit`, `npm run lint`, and `npm run build`.

---

## 2. Tailwind CSS v4 Audit & Repair

### Issues Identified & Addressed:
1. **Unregistered Tokens**: Custom color aliases such as `paper`, `ink`, `sepia`, `accent-secondary`, `background-cool` were referenced in parts of the codebase before being formally registered in `@theme inline`.
2. **Dynamic Class Risks**: Verified all class names are static and discoverable by the Tailwind compiler.
3. **v4 Configuration Standard**: Consolidated tokens in [`src/styles/design-tokens.css`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/styles/design-tokens.css) and [`src/styles/tokens.css`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/styles/tokens.css) using `@theme inline`.

### Theme Mapping Added to `tokens.css`:
```css
@theme inline {
  --color-background: var(--background);
  --color-background-elevated: var(--background-elevated);
  --color-background-cool: var(--background-cool);
  --color-background-dark: var(--background-dark);
  --color-background-card: var(--background-card);

  --color-foreground: var(--foreground);
  --color-foreground-muted: var(--foreground-muted);
  --color-foreground-faint: var(--foreground-faint);

  /* Semantic Literary Aliases */
  --color-paper: var(--bg-primary);
  --color-paper-elevated: var(--bg-elevated);
  --color-paper-dark: var(--bg-paper-dark);
  --color-ink: var(--text-primary);
  --color-ink-muted: var(--text-muted);
  --color-ink-faint: var(--text-faint);
  --color-sepia: var(--accent-sepia);

  --color-border: var(--border);
  --color-border-subtle: var(--border-subtle);
  --color-border-strong: var(--border-strong);

  --color-accent: var(--accent);
  --color-accent-light: var(--accent-light);
  --color-accent-secondary: var(--accent-secondary);
  --color-accent-warm: var(--accent-warm);
}
```

---

## 3. Universal Image System Architecture

### Runtime Conflict Resolved:
- **Error**: Next.js Image flagged runtime warnings when `fill` and explicit `width`/`height` were supplied simultaneously, or when SVG data URLs (`data:image/svg+xml`) were rendered with `fill`.
- **Solution**: Built [`SmartImage.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/media/SmartImage.tsx) which detects SVG data URLs (rendering standard SVG container sizing) and separates `fill` responsive mode from explicit `width`/`height` dimensions.

### Components Created in `src/components/media/`:

| Component | File | Responsibilities |
|---|---|---|
| **`SmartImage`** | [`src/components/media/SmartImage.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/media/SmartImage.tsx) | Base image component preventing SVG/fill conflicts, handling Cloudinary URLs and graceful error fallbacks. |
| **`PortraitImage`** | [`src/components/media/PortraitImage.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/media/PortraitImage.tsx) | Intimate memory photograph frame for hero and profile sections with delicate tilt and soft borders. |
| **`MemoryPhoto`** | [`src/components/media/MemoryPhoto.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/media/MemoryPhoto.tsx) | Archival photograph container for gallery fragments with caption, date, and location tags. |
| **`CoverImage`** | [`src/components/media/CoverImage.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/media/CoverImage.tsx) | Golden-ratio book cover container for poems and notebook entries. |

---

## 4. Poetry Reading Experience System

### Architecture Created in `src/components/poetry/`:

| Component | File | Purpose |
|---|---|---|
| **`LanguageBadge`** | [`src/components/poetry/LanguageBadge.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/poetry/LanguageBadge.tsx) | Clean badge indicating language (नेपाली · Nepali, English, द्विभाषिक · Mixed). |
| **`PoemMeta`** | [`src/components/poetry/PoemMeta.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/poetry/PoemMeta.tsx) | Understated metadata strip showing language, form (कविता / गजल), location, and date. |
| **`PoemCard`** | [`src/components/poetry/PoemCard.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/poetry/PoemCard.tsx) | Literary archive entry displaying title, first line quotation, language, and chapter number. |
| **`PoemReader`** | [`src/components/poetry/PoemReader.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/poetry/PoemReader.tsx) | Focused reading room with generous whitespace, Devanagari font scaling, audio recitation support, and previous/next navigation. |

---

## 5. Files Changed & Summary of Actions

| File | Action | Reason |
|---|---|---|
| [`src/styles/design-tokens.css`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/styles/design-tokens.css) | Modified | Added complete variable tokens for paper canvas, ink, and sepia. |
| [`src/styles/tokens.css`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/styles/tokens.css) | Modified | Mapped all semantic color aliases (`paper`, `ink`, `sepia`, `accent`) in Tailwind v4 `@theme inline`. |
| [`src/components/media/SmartImage.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/media/SmartImage.tsx) | Created | Core image component preventing Next.js fill/width conflicts and SVG errors. |
| [`src/components/media/PortraitImage.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/media/PortraitImage.tsx) | Created | Memory portrait photograph frame for hero and about pages. |
| [`src/components/media/MemoryPhoto.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/media/MemoryPhoto.tsx) | Created | Gallery photograph component with caption, date, and location. |
| [`src/components/media/CoverImage.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/media/CoverImage.tsx) | Created | Book-cover aspect ratio image container. |
| [`src/components/common/MemoryImage.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/common/MemoryImage.tsx) | Modified | Updated to use `SmartImage` internally. |
| [`src/components/poetry/LanguageBadge.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/poetry/LanguageBadge.tsx) | Created | Language identification badge for poetry. |
| [`src/components/poetry/PoemMeta.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/poetry/PoemMeta.tsx) | Created | Understated metadata display for poems and ghazals. |
| [`src/components/poetry/PoemCard.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/poetry/PoemCard.tsx) | Created | Literary archive entry for poetry list. |
| [`src/components/poetry/PoemReader.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/poetry/PoemReader.tsx) | Created | Focused reading room for individual poem pages. |
| [`src/app/(frontend)/poetry/page.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/app/(frontend)/poetry/page.tsx) | Modified | Updated to use `PoemCard` and direct Supabase queries. |
| [`src/app/(frontend)/poetry/[slug]/page.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/app/(frontend)/poetry/[slug]/page.tsx) | Modified | Updated to use `PoemReader` with previous/next navigation. |
| [`src/components/home/PoetryFragment.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/home/PoetryFragment.tsx) | Modified | Enhanced book excerpt presentation with `LanguageBadge`. |
| [`src/components/home/HomeHero.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/home/HomeHero.tsx) | Modified | Integrated `PortraitImage` component. |
| [`src/features/gallery/GalleryViewer.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/features/gallery/GalleryViewer.tsx) | Modified | Replaced conflicting Next Image props with `SmartImage`. |
| [`src/features/gallery/FeaturedFragment.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/features/gallery/FeaturedFragment.tsx) | Modified | Replaced conflicting Next Image props with `SmartImage`. |
| [`src/features/home/OriginStory.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/features/home/OriginStory.tsx) | Modified | Replaced conflicting Next Image props with `SmartImage`. |
| [`src/features/home/JourneyStory.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/features/home/JourneyStory.tsx) | Modified | Replaced conflicting Next Image props with `SmartImage`. |
| [`src/features/home/LifeFragments.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/features/home/LifeFragments.tsx) | Modified | Replaced conflicting Next Image props with `SmartImage`. |
| [`src/features/home/PresentChapter.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/features/home/PresentChapter.tsx) | Modified | Replaced conflicting Next Image props with `SmartImage`. |
| [`src/features/home/AboutPreview.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/features/home/AboutPreview.tsx) | Modified | Replaced conflicting Next Image props with `SmartImage`. |
| [`src/features/home/FragmentsPreview.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/features/home/FragmentsPreview.tsx) | Modified | Replaced conflicting Next Image props with `SmartImage`. |
| [`src/features/home/OriginSection.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/features/home/OriginSection.tsx) | Modified | Replaced conflicting Next Image props with `SmartImage`. |
| [`src/app/(frontend)/notebook/[slug]/page.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/app/(frontend)/notebook/[slug]/page.tsx) | Modified | Replaced conflicting Next Image props with `SmartImage`. |
| [`src/components/admin/ImageUploader.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/components/admin/ImageUploader.tsx) | Modified | Updated preview to use `SmartImage`. |
| [`src/app/admin/memories/page.tsx`](file:///home/iambishal/Programming/Portfolio-Bksh/bikash-baniya-portfolio/src/app/admin/memories/page.tsx) | Modified | Updated card preview to use `SmartImage`. |

---

## 6. Testing & Verification Results

| Command | Target | Status | Notes |
|---|---|---|---|
| `npx tsc --noEmit` | TypeScript Strict Type Checking | **Passed** | 0 type errors |
| `npm run lint` | ESLint Code Quality Rules | **Passed** | 0 errors, 0 warnings |
| `npm run build` | Next.js Production Turbopack Build | **Passed** | All 27 routes compiled statically with 1-hour ISR |

---

## 7. Next Recommendations

1. **Audio Recitation Files**: Upload audio recordings to Cloudinary and link them directly in the Admin Studio (`/admin/poetry`) for poems and ghazals.
2. **Nepali / English Dual Reading Mode**: Provide an in-place stanza toggle on bilingual poems for easy parallel reading.
3. **Printable Booklet Export**: Create an export layout optimized for print/PDF for Bikash's collected poems.
