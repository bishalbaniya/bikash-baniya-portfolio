# Bikash Baniya Personal Website — Design System

## 1. Visual Philosophy

The design language is editorial, literary, personal, mature, and quietly modern.

It should feel like a beautifully designed independent magazine combined with a personal journal and poetry book.

Avoid:
- résumé / developer portfolio aesthetics
- corporate SaaS patterns
- luxury fashion website imitation
- generic dark mode portfolios
- childish pastels
- excessive glassmorphism or glowing borders

## 2. Color Palette

### Foundation
- **Ink** `#111827` — primary dark text, strong visual anchors
- **Midnight** `#172033` — dark editorial sections, selective immersion
- **Paper** `#F6F3EC` — main warm light background
- **Soft Paper** `#FBF9F4` — slightly lighter surfaces
- **Stone** `#D8D5CD` — subtle borders, dividers, muted surfaces
- **Muted Ink** `#646B73` — secondary text, metadata, captions
- **Muted Blue** `#627B94` — subtle interactive accent
- **Forest** `#455C50` — memory/home accents, sparingly
- **Warm Amber** `#B88452` — tiny highlights, active markers, very sparingly

## 3. Semantic Tokens

CSS custom properties defined in `src/styles/tokens.css`:

- `--background` / `--background-elevated` / `--background-dark`
- `--foreground` / `--foreground-muted`
- `--border`
- `--accent` / `--accent-secondary` / `--accent-warm`
- `--focus`
- `--selection-bg` / `--selection-text`
- `--dark-background` / `--dark-foreground` / `--dark-muted` / `--dark-border`

Use semantic tokens in components. Do not hardcode hex values.

## 4. Typography

### Fonts
- **Display / Editorial**: Cormorant Garamond — major headings, poetic statements
- **Body / UI**: Manrope — body text, navigation, metadata, buttons
- **Devanagari / Poetry**: Noto Serif Devanagari — Nepali text, poetry

### Variables
- `--font-display`
- `--font-body`
- `--font-devanagari`

### Scale (fluid where appropriate)
- Hero / Display XL: ~72–96px desktop, ~44–56px mobile
- Display Large: ~56–72px desktop, ~38–48px mobile
- H1: ~48–64px desktop, ~36–44px mobile
- H2: ~36–48px desktop, ~30–38px mobile
- H3: ~26–32px desktop, ~24–28px mobile
- Body Large: 18–21px
- Body: 16–18px
- Small / Metadata: 12–14px

### Line Height
- Display: 1.05–1.1
- Body: 1.65–1.75
- Poetry: 1.85–2

### Letter Spacing
- Small uppercase labels: 0.08em–0.16em
- No excessive tracking in paragraphs

## 5. Spacing

Base rhythm: 4px / 8px

Tokens: `--space-1` through `--space-12`

Typical section vertical spacing:
- Mobile: 72–96px
- Desktop: 120–160px

Chapter sections: larger breathing room.

## 6. Layout

- Site max width: 1440px
- Content max width: 1280px
- Reading width: 62ch
- Poetry width: 40–48rem

Gutters:
- Mobile: 20–24px
- Tablet: 32px
- Desktop: 48–64px

## 7. Borders & Radii

- Default border: 1px stone/muted tokens
- Small radius: 4px
- Medium radius: 8px
- Large radius: 16px
- Image radius: 2–8px
- Pill: only for small tags/status items

Avoid thick borders, glowing borders, neon outlines.

## 8. Shadows

Minimal shadows. Hierarchy comes from spacing, typography, photography, and contrast.

Tokens:
- `--shadow-soft`
- `--shadow-medium`

Use very sparingly.

## 9. Images

Photography is central.

Principles:
- Preserve natural aspect ratio
- Avoid excessive rounding
- Allow portrait and landscape
- Subtle hover scaling later
- No artificial overlays by default
- Captions should be quiet
- Date/location metadata may accompany images
- Old photos may have grain later

Do NOT globally force `aspect-ratio: 1/1`.

## 10. Buttons

Variants: `primary`, `secondary`, `ghost`

- Primary: ink background, paper foreground
- Secondary: transparent / bordered
- Ghost: text-forward

Radius: small/medium. Avoid giant pill buttons.

States: keyboard focus, disabled, hover, active.

## 11. Text Links

- Subtle underline
- Animated underline later
- No overanimation now

## 12. Editorial Labels (Eyebrow)

- Manrope
- Uppercase
- Small
- Subtle tracking
- Muted foreground

Use for: Chapter markers, section labels, metadata tags.

## 13. Quotes

Basic reusable quote style:
- display serif
- subtle divider
- source metadata

No giant decorative quotation marks. No generic testimonial cards.

## 14. Motion Tokens

- `--duration-fast`: 160ms
- `--duration-base`: 260ms
- `--duration-slow`: 500ms
- `--ease-standard`: cubic-bezier(0.4, 0, 0.2, 1)
- `--ease-soft`: cubic-bezier(0.4, 0, 0.2, 1)
- `--ease-editorial`: cubic-bezier(0.25, 0.1, 0.25, 1)

Avoid bounce, elastic UI, overshoot, spin, constant movement.

## 15. Reduced Motion

Global `@media (prefers-reduced-motion: reduce)` foundation in `globals.css`.

Disable transitions, transforms, scroll behavior, decorative animation.

Do not eliminate functional feedback.

## 16. Custom Cursor Visual Direction

Visual tokens defined only. Not implemented in Phase 03.

- `--cursor-size`: 12px
- `--cursor-border`: 1px solid ink
- `--cursor-fill`: ink
- `--cursor-scale-active`: 0.75

Intent: small, subtle, elegant, not neon, not gaming-like, not distracting.

Architectural boundary: `features/cursor/`. Controlled by `enableCustomCursor` in `src/lib/features.ts`.

## 17. Accessibility

- Semantic HTML
- Keyboard navigation
- Visible focus ring (`2px solid var(--focus)`, `2px` offset)
- Meaningful alt text
- Correct heading hierarchy
- Sufficient contrast
- `prefers-reduced-motion` support
- No hover-only essential behavior

## 18. Responsive Foundation

Mobile-first. Tailwind default breakpoints.

No architectural decisions that make responsive adaptation difficult.

## 19. What Must Wait for Phase 04+

- Full homepage hero composition
- Final header design / scroll behavior
- Journey timeline UI
- Poetry reader UI
- Gallery grid
- Notebook interface
- Final footer content
- GSAP / Motion animations
- Custom cursor implementation
- Image filters / grain texture
- Dark/light mode switching (not planned, but dark sections exist)

## 20. Anti-Patterns to Avoid

- Skill progress bars
- Project cards
- Technology logos / client logos
- Testimonial cards
- "Hire Me" / "Download CV"
- Giant gradient blobs
- Floating tech icons
- GitHub contribution visuals
- Stats counters
- Circular profile photo with gradient border
- Generic SaaS dashboard aesthetics
- Bright purple gradients
- Neon / cyberpunk
- Excessive beige minimalism
