# Bikash Baniya Personal Website — CMS Schema Documentation

## 1. Collections

### Users (`users`)
Payload CMS administrators only. No public registration. Uses Payload's built-in authentication.

Fields:
- `name` — Human-readable administrator name (required)

Admin group: Administration

---

### Media (`media`)
Central media library. Stores uploaded files. Not the same as gallery editorial items.

Fields:
- `alt` — Alternative text for accessibility (required)
- `caption` — Human-readable caption
- `location` — Where the photograph was taken
- `capturedAt` — Approximate or actual photograph date
- `photographer` — Optional attribution
- `mediaType` — `image` or `audio` (default: image). Audio reserved for future poetry readings.
- SEO fields: `metaTitle`, `metaDescription`, `socialImage`

Admin group: Content

---

### Poems (`poems`)
First-class content. Poetry is not a secondary blog feature.

Fields:
- `title` — Poem title, Unicode-friendly (required)
- `slug` — URL identifier, auto-generated from title but manually editable (required, unique, indexed)
- `poemType` — `poem` (कविता), `ghazal` (गजल), or `other`
- `language` — `ne` (Nepali), `en` (English), or `mixed`
- `body` — The poem itself, rich text with Lexical (required). Preserves line breaks and stanza breaks.
- `excerpt` — Short preview for listings and featured sections (optional)
- `fragments` — Manually curated reusable lines/portions (array, max 10). Each item has `text` (required) and `label` (optional, admin-only).
- `writtenAt` — Approximate date written
- `writtenLocation` — Where it was written
- `coverImage` — Optional associated image (upload → media)
- `audioReading` — Optional audio recording (upload → media)
- `featured` — Boolean, for homepage/featured sections
- `featuredOrder` — Number for ordering featured poems
- SEO fields: `metaTitle`, `metaDescription`, `socialImage`

Drafts/versions: Enabled (20 versions per document)

Admin group: Writing

Default columns: title, poemType, language, featured, updatedAt

---

### JourneyEntries (`journey-entries`)
Personal/academic journey timeline. Flexible documents, not hardcoded stages.

Fields:
- `title` — e.g. "Rastriya Rotary School", "SEE", "Leaving Home" (required)
- `slug` — URL identifier, auto-generated but editable (required, unique, indexed)
- `chapter` — Narrative grouping: `manahari`, `school-years`, `growing-years`, `leaving-home`, `south-korea`, `still-writing`
- `entryType` — `memory`, `education`, `milestone`, `transition`
- `summary` — Short description for timeline previews (required)
- `story` — Longer narrative, restrained rich text (optional)
- `yearLabel` — Flexible year/period label, e.g. "2072–2074 SEE" or "2023–Present"
- `startDate` / `endDate` — Optional dates
- `institution` — e.g. "Rastriya Rotary School"
- `location` — Where this chapter took place
- `academicResult` — Optional group with `label` (e.g. "SEE GPA") and `value` (e.g. "3.95")
- `primaryImage` — Optional main image (upload → media)
- `gallery` — Up to 12 additional photos (upload → media, hasMany)
- `relatedPoem` — Optional associated poem (relationship → poems)
- `quoteOverride` — Optional manual quote/thought
- `displayOrder` — Manual narrative ordering (default: 100). Lower numbers appear first.
- `featured` — Boolean for homepage/featured sections
- SEO fields: `metaTitle`, `metaDescription`, `socialImage`

Drafts/versions: Enabled (20 versions per document)

Admin group: Journey

Default columns: title, chapter, yearLabel, featured, displayOrder, updatedAt

---

### GalleryItems (`gallery-items`)
Curated photographic memories. Distinct from raw Media files.

Fields:
- `title` — Optional formal title
- `image` — The photograph (upload → media, required)
- `caption` — Optional caption
- `location` — Where the photo was taken
- `capturedAt` — Date taken
- `category` — `manahari`, `school`, `family`, `friends`, `korea`, `places`, `ordinary-days`, `other`
- `relatedJourneyEntry` — Optional link to journey entry
- `relatedPoem` — Optional link to poem
- `quoteOrThought` — Optional independent memory/thought
- `featured` — Boolean
- `displayOrder` — Manual ordering (default: 100)
- SEO fields: `metaTitle`, `metaDescription`, `socialImage`

Drafts/versions: Enabled (20 versions per document)

Admin group: Content

Default columns: title, category, location, featured, displayOrder

---

### NotebookEntries (`notebook-entries`)
Lightweight personal observations and mini journal entries. Not a traditional blog.

Fields:
- `title` — Optional
- `slug` — URL identifier, derived from title or manually entered (required, unique, indexed)
- `content` — Short entry text (textarea, required)
- `language` — `ne`, `en`, or `mixed` (default: en)
- `image` — Optional image (upload → media)
- `location` — Optional
- `entryDate` — Optional date
- `featured` — Boolean

Drafts/versions: Enabled (20 versions per document)

Admin group: Writing

Default columns: title, language, entryDate, featured, updatedAt

---

## 2. Globals

### Profile (`profile`)
Single source of truth for Bikash's personal profile.

Fields:
- `fullName` — Default: "Bikash Baniya" (required)
- `shortName` — Optional
- `heroPortrait` — Optional hero image (upload → media)
- `secondaryPortrait` — Optional secondary image (upload → media)
- `origin` — Group: `place` (default: "Manahari, Makawanpur, Nepal"), `school` (default: "Rastriya Rotary School"), `schoolLocation` (default: "Manahari-7, Makawanpur")
- `currentChapter` — Group: `label` (default: "South Korea"), `description` (optional)
- `biography` — Longer personal introduction (rich text)
- `shortIntroduction` — Brief introduction
- `socialLinks` — Array of platform/url pairs (Facebook, Instagram, LinkedIn, Email, Other)
- `contactEmail` — Optional public contact email
- SEO fields: `metaTitle`, `metaDescription`, `socialImage`

Admin group: Profile / Settings

---

### SiteSettings (`site-settings`)
Site-wide configuration.

Fields:
- `siteName` — Default: "Bikash Baniya" (required)
- `siteDescription` — Optional short description
- `defaultSocialImage` — Optional default social sharing image (upload → media)
- `featureFlags` — Group containing `customCursor` (boolean, default: true)
- `seoDefaults` — Group: `metaTitle` (default: "Bikash Baniya"), `metaDescription`, `socialImage`

Admin group: Profile / Settings

---

## 3. Relationships Summary

- Poems can have an optional `coverImage` and `audioReading` (both → Media)
- JourneyEntries can have a `primaryImage`, `gallery` (hasMany → Media), and `relatedPoem` (→ Poems)
- GalleryItems have an `image` (→ Media), optional `relatedJourneyEntry` (→ JourneyEntries), and optional `relatedPoem` (→ Poems)
- NotebookEntries have an optional `image` (→ Media)
- Profile has `heroPortrait`, `secondaryPortrait` (→ Media), and `socialLinks` (local array)
- SiteSettings has `defaultSocialImage` and `seoDefaults.socialImage` (→ Media)

---

## 4. Draft / Publish Behavior

Drafts are enabled for editorial collections:
- Poems
- JourneyEntries
- GalleryItems
- NotebookEntries

Version limit: 20 versions per document.

Users and Media do not have drafts.

Globals (Profile, SiteSettings) do not have drafts in Phase 02.

Only published documents are publicly readable. Drafts are only visible to authenticated admins.

---

## 5. Poetry Fragments Concept

`fragments[]` on Poems allows Bikash to manually select lines or short portions that can later appear throughout the site. Fragments are intentionally curated by hand — never auto-extracted. Each fragment has:
- `text` — The fragment itself (required)
- `label` — Admin organization label, e.g. "Journey transition", "Home page", "Photo companion" (optional)

Maximum 10 fragments per poem.

---

## 6. Journey Ordering Concept

Journey entries use `displayOrder` (number, default 100) for manual narrative ordering. This is independent of database timestamps or dates because the journey is intentionally curated. Lower numbers appear first.

---

## 7. Media vs Gallery Difference

- **Media** = asset/file storage. Central file library.
- **GalleryItems** = curated editorial memories. Each gallery item has context, category, caption, and relationships.

Do not use Media as the public gallery. GalleryItems are the public-facing editorial layer.

---

## 8. Future Audio Support

The `mediaType` field on Media and the `audioReading` field on Poems reserve support for future poetry audio readings. No audio UI is built in Phase 02.

---

## 9. Storage Provider

Storage is intentionally provider-agnostic at this stage. Development uses local Payload upload storage. Production object/image storage (e.g., Cloudflare R2, Cloudinary, S3-compatible) will be configured in a later CMS/deployment phase.

---

## 10. Who Can Change What

- **Public visitors**: Read published content only.
- **Authenticated admins**: Create, update, delete, publish, manage users, change profile/settings.
- **No public registration**: Payload admin auth only.
- **No roles beyond admin**: Single admin role for now.

---

## 11. Fields Intentionally Left Flexible

- `yearLabel` on JourneyEntries: Free-form text to accommodate Nepali calendar years, ranges, or unknown dates.
- `location` on Media and JourneyEntries: Free-form text, no predefined enum.
- `writtenLocation` on Poems: Free-form text.
- `chapter` options on JourneyEntries: Fixed select for now, but new options can be added later.
- `category` options on GalleryItems: Fixed select for now, extensible later.

---

## 12. South Korea Representation

South Korea appears only as:
- A `chapter` value (`south-korea`) in JourneyEntries
- A `category` value (`korea`) in GalleryItems
- A possible `writtenLocation` or `location` text
- A `currentChapter.label` default in Profile

There are no fields such as `achievementCountry`, `successDestination`, or `internationalAchievement`.
