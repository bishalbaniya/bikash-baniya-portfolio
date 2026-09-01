# Admin / CMS Guide

This document is written for Bikash and future editors. It explains how the Payload admin should be used, what each section does, and how to add or edit content without breaking the site's tone, navigation, or bilingual behavior.

## 1. Access

- `/admin` opens the Payload admin panel.
- Authentication is handled via the `users` collection.
- If you need a new admin account, create a user in **Administration > Users**.

## 2. Content Groups

The admin sidebar is divided into intentional groups. Do not move collections between groups without discussion.

| Group | Collections / Globals | Purpose |
| --- | --- | --- |
| Administration | Users | CMS user management. |
| Visual Archive | Media, Gallery Items | Uploads and photo memories. |
| Writing | Poems, Notebook Entries | Primary writing and quick thoughts. |
| Journey | Journey Entries | Narrative chapters. |
| Profile / Settings | Profile, Site Settings | Global identity and feature flags. |

## 3. Writing, Nepali, and Devanagari

- Always enter Nepali text directly as Devanagari Unicode.
- Do not use Romanized Nepali as a substitute.
- Titles, body text, and excerpts may mix scripts where it is intentional.
- If a field is optional, leave it blank rather than adding placeholder text.

## 4. Collections

### Poems

This is first-class content. Treat each poem as a finished piece.

- `Title`: Use the intended title in Nepali, English, or mixed script.
- `Slug`: Keep it readable. Hyphens are fine. Avoid auto-generated slugs when they are unusable.
- `Poem Type`: Use **कविता** for standalone poems and **गजल** for ghazals.
- `Body`: Use simple formatting. Preserve line breaks. Avoid unnecessary bold or italics.
- `Excerpt`: One to three short lines. Used in previews and cards.
- `Reusable Fragments`: Manually chosen lines that may appear elsewhere. Do not auto-populate these from the body.
- `Featured`: Only mark a poem as featured if you intend it to appear on the homepage or a featured section.
- `Featured Order`: Lower numbers appear first when multiple featured poems are shown.

### Notebook Entries

- Short observations or quick thoughts.
- Titles are optional. Untitled entries are normal.
- Keep content lightweight. Long essays belong in the Journey section or as Poems.

### Journey Entries

- Each entry is a narrative chapter or milestone.
- `Chapter` is a narrative grouping. **South Korea** is a chapter, not an achievement.
- `Entry Type` should reflect the nature of the moment: memory, education, milestone, or transition.
- `Story` is for longer narrative used on Journey pages. Keep formatting simple.
- `Year Label` is flexible. Examples: `2072–2074 SEE`, `2023–Present`.
- `Academic Result` is supporting context only. Leave empty when not applicable.
- `Related Poem` is optional. Link a poem when it reflects this chapter.

### Gallery Items

- Each item is a photo with optional context.
- `Category` is the visual theme. Choose the best fit.
- `Quote or Thought` is a small independent memory. It is not a caption.
- `Related Journey Entry` links the photo to a Journey chapter when relevant.

### Media

- Upload images with meaningful `Alt Text`.
- `Media Type` is mostly `image`. `audio` is reserved for future poetry readings.
- `Location`, `Date Taken`, and `Photographer` are optional but recommended for visual archive items.

## 5. Globals

### Profile

- Identity content shown across the site.
- `Origin` fields describe stable biographical roots.
- `Current Chapter` describes where Bikash is now. Do not frame South Korea as the final achievement.
- `Social Links` require full URLs including protocol.

### Site Settings

- `Feature Flags` control optional behaviors.
- `SEO Defaults` are fallbacks. Prefer setting SEO fields on individual documents when available.

## 6. SEO Fields

Most collections expose common SEO fields:

- `Meta Title`: Optional. Falls back to the document title if empty.
- `Meta Description`: Optional short description for search and social sharing.
- `Social Image`: Optional image. Falls back to the default social image when empty.

## 7. Drafts and Versions

- Drafts are enabled for most collections.
- Use drafts for incomplete work. Publish only when the content is ready to appear publicly.
- Do not publish broken links, placeholder text, or empty rich-text fields.

## 8. Ordering and Visibility

- `Display Order` controls manual ordering. Lower numbers appear first.
- `Featured` controls whether an item appears on the homepage or featured sections.
- Do not mark everything as featured. Curate deliberately.

## 9. Content Principles

- Poetry is first-class. Every poem deserves intentional entry, not rushed publishing.
- South Korea is the current chapter, not the climax.
- The site supports mixed English and Nepali (Devanagari) without transliteration.
- Keep admin descriptions honest and specific. Avoid generic copy.

## 10. When in Doubt

- Add a note in the admin description instead of guessing.
- Ask before restructuring collections, changing slugs, or deleting published content.
