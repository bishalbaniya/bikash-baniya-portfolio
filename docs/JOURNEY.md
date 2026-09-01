# Bikash Baniya Personal Website — Journey Documentation

## 1. Narrative Philosophy

The journey page is not a résumé or academic timeline. It is a personal editorial storytelling experience that walks through Bikash's life chapter by chapter.

The story remains open-ended. South Korea is the current chapter, not the climax or final achievement.

## 2. Chapter Structure

1. Journey Intro
2. Chapter 01 — Manahari
3. Chapter 02 — School Years
4. Academic Moment — SEE
5. Chapter 03 — +2 / Growing Years
6. Poetry Interruption
7. Chapter 04 — Leaving Home
8. Distance Transition
9. Chapter 05 — South Korea / Current Chapter
10. Current Studies Moment
11. Open Timeline / Future
12. Closing — Still Writing
13. Minimal route footer / site footer

## 3. Approved Facts

- Bikash Baniya
- Origin: Manahari, Makawanpur, Nepal
- School: Rastriya Rotary School
- School location: Manahari-7, Makawanpur
- Strong academic performance at school and SEE level
- Strong +2 result
- Currently pursuing undergraduate studies in South Korea
- Writes poetry / गजल

## 4. Placeholders

- Exact marks, rank, GPA, years
- University name, degree, course
- Korean city
- School dates
- Personal anecdotes
- Poem lines
- Quotes
- Family stories
- All image content

## 5. Academic Presentation Philosophy

Academic success is communicated through typography and documentary detail, not achievement badges, progress bars, or counters.

- No trophy icons
- No medals
- No stars
- No achievement badges
- No progress bars
- No percentage circles
- No animated counters

## 6. South Korea Rule

Never frame South Korea as:
- success/achievement
- dream achieved
- international success
- made it abroad
- destination
- success story

Always frame as:
- current chapter
- continuing studies
- still learning
- still becoming
- another place in the journey

## 7. Poetry Interruption Rule

Poetry fragments should later come from `Poems.fragments`. Do NOT invent poetry. Use explicit placeholders until real poems are provided.

## 8. Open-Ended Timeline Principle

The journey does not end with South Korea. The final node is open (`○`), labeled "Still going...", communicating that no final destination has been reached.

## 9. Motion Intentionally Deferred

- No scroll progress
- No animated timeline
- No parallax
- No GSAP / Motion libraries
- No custom cursor
- No advanced animations

These belong to Phase 09.

## 10. CMS Relationship

The Journey page should conceptually align with `JourneyEntries` collection fields:
- title, chapter, entryType, yearLabel, location, institution
- summary, story, academicResult
- primaryImage, gallery, relatedPoem, quoteOverride
- displayOrder, featured

CMS integration will happen in Phase 11+.

## 11. Mobile Behavior

- Chapter order preserved
- No horizontal overflow
- Image placeholders responsive
- Academic details readable
- Poetry interruption readable
- Open timeline ending understandable
- Connecting line does not overlap text

## 12. Phase 09 Animation Opportunities

- Subtle connecting line/motif animation
- Chapter reveal on scroll
- Image fade-in
- Open timeline pulse

All built on existing CSS foundation.
