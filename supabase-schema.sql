-- ============================================================================
-- Bikash Journey Website - Supabase Database Schema & Seed Data
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- 1. Profile Table (Single row for site owner profile)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profile (
  id INTEGER PRIMARY KEY CHECK (id = 1) DEFAULT 1,
  full_name TEXT NOT NULL DEFAULT 'Bikash Baniya',
  short_name TEXT DEFAULT 'Bikash',
  introduction TEXT,
  biography TEXT,
  current_chapter_label TEXT DEFAULT 'South Korea',
  current_chapter_description TEXT DEFAULT 'A new place, a different rhythm, and another chapter still being written.',
  birth_place TEXT DEFAULT 'Manahari, Makawanpur, Nepal',
  location TEXT DEFAULT 'South Korea',
  profile_image TEXT,
  secondary_image TEXT,
  social_links JSONB DEFAULT '[]'::jsonb,
  contact_email TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 2. Journey Milestones Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.journey (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  year TEXT,
  chapter TEXT NOT NULL DEFAULT 'manahari',
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_story TEXT,
  full_story TEXT,
  location TEXT,
  institution TEXT,
  academic_result_label TEXT,
  academic_result_value TEXT,
  cover_image TEXT,
  gallery_images JSONB DEFAULT '[]'::jsonb,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_featured BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 3. Poems & Ghazals Table
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.poems (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  language TEXT NOT NULL DEFAULT 'en', -- 'en', 'ne', 'mixed', etc.
  poem_type TEXT NOT NULL DEFAULT 'poem', -- 'poem', 'ghazal', 'other'
  first_line TEXT,
  full_poem TEXT NOT NULL,
  cover_image TEXT,
  audio_url TEXT,
  written_at TEXT,
  written_location TEXT,
  homepage_featured BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 4. Memories / Gallery Table (Fragments)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.memories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT,
  description TEXT,
  image TEXT NOT NULL,
  date TEXT,
  location TEXT,
  category TEXT NOT NULL DEFAULT 'places', -- 'manahari', 'school', 'places', 'korea', 'friends', 'other'
  quote_or_thought TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 5. Notebook Table (Observations & Essays)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.notebook (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  content TEXT NOT NULL,
  cover_image TEXT,
  date TEXT,
  location TEXT,
  language TEXT DEFAULT 'en',
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- Triggers for auto-updating updated_at timestamp
-- ============================================================================
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS tr_profile_updated ON public.profile;
CREATE TRIGGER tr_profile_updated BEFORE UPDATE ON public.profile
  FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS tr_journey_updated ON public.journey;
CREATE TRIGGER tr_journey_updated BEFORE UPDATE ON public.journey
  FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS tr_poems_updated ON public.poems;
CREATE TRIGGER tr_poems_updated BEFORE UPDATE ON public.poems
  FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS tr_memories_updated ON public.memories;
CREATE TRIGGER tr_memories_updated BEFORE UPDATE ON public.memories
  FOR EACH ROW EXECUTE FUNCTION update_timestamp();

DROP TRIGGER IF EXISTS tr_notebook_updated ON public.notebook;
CREATE TRIGGER tr_notebook_updated BEFORE UPDATE ON public.notebook
  FOR EACH ROW EXECUTE FUNCTION update_timestamp();

-- ============================================================================
-- Row Level Security (RLS) Policies
-- Public READ for everyone; Authenticated write for admin.
-- ============================================================================
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journey ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.poems ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notebook ENABLE ROW LEVEL SECURITY;

-- Profile RLS
CREATE POLICY "Public profiles are viewable by everyone."
  ON public.profile FOR SELECT
  USING (true);

CREATE POLICY "Admins can insert/update profile."
  ON public.profile FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Journey RLS
CREATE POLICY "Public journey entries are viewable by everyone."
  ON public.journey FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage journey entries."
  ON public.journey FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Poems RLS
CREATE POLICY "Public poems are viewable by everyone."
  ON public.poems FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage poems."
  ON public.poems FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Memories RLS
CREATE POLICY "Public memories are viewable by everyone."
  ON public.memories FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage memories."
  ON public.memories FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Notebook RLS
CREATE POLICY "Public notebook entries are viewable by everyone."
  ON public.notebook FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage notebook entries."
  ON public.notebook FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- Initial Seed Data
-- ============================================================================

INSERT INTO public.profile (
  id, full_name, short_name, introduction, biography,
  current_chapter_label, current_chapter_description,
  birth_place, location, profile_image, social_links
) VALUES (
  1,
  'Bikash Baniya',
  'Bikash',
  'I grew up in Manahari and am currently continuing my undergraduate studies in South Korea. This site brings together parts of my journey, writing, photographs, and the small observations collected along the way.',
  'I grew up in Manahari and am currently continuing my undergraduate studies in South Korea. This site brings together parts of my journey, writing, photographs, and the small observations collected along the way.',
  'South Korea',
  'A new place, a different rhythm, and another chapter still being written.',
  'Manahari, Makawanpur, Nepal',
  'South Korea',
  NULL,
  '[]'::jsonb
) ON CONFLICT (id) DO NOTHING;

INSERT INTO public.journey (
  year, chapter, title, slug, short_story, full_story, location, display_order, is_featured
) VALUES
('Early years', 'manahari', 'Manahari', 'manahari', 'The earliest chapters were shaped by familiar roads, classrooms, and the routines of home.', 'The earliest chapters were shaped by familiar roads, classrooms, and the routines of home.', 'Manahari, Nepal', 1, true),
('School', 'school-years', 'School Years', 'school-years', 'School years were less about a single milestone and more about learning how curiosity grows.', 'School years were less about a single milestone and more about learning how curiosity grows.', 'Manahari, Nepal', 2, true),
('SEE', 'growing-years', 'SEE', 'see', 'An important academic transition, but only one part of a much longer journey.', 'An important academic transition, but only one part of a much longer journey.', 'Manahari, Nepal', 3, true),
('+2', 'growing-years', '+2', 'plus-two', 'The world began to feel a little wider, and the questions became different.', 'The world began to feel a little wider, and the questions became different.', 'Manahari, Nepal', 4, true),
('Leaving Home', 'leaving-home', 'Leaving Home', 'leaving-home', 'Eventually the journey moved beyond the places that had always felt familiar.', 'Eventually the journey moved beyond the places that had always felt familiar.', 'Manahari, Nepal', 5, true),
('Now', 'south-korea', 'South Korea', 'south-korea', 'A different language, pace, and environment became part of everyday life.', 'A different language, pace, and environment became part of everyday life.', 'South Korea', 6, true),
('Current', 'still-writing', 'Current Studies', 'current-studies', 'The chapter is still unfolding.', 'The chapter is still unfolding.', 'South Korea', 7, true),
('Future', 'still-writing', 'Open Journey', 'open-journey', 'The next chapters have not been written yet.', 'The next chapters have not been written yet.', '', 8, true)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.poems (
  title, slug, language, poem_type, first_line, full_poem, homepage_featured, display_order
) VALUES
('Sample Poem I', 'sample-poem-i', 'en', 'poem', 'Temporary excerpt for layout testing.', 'Temporary poem content used only to test typography, stanza spacing, and reading layout.\nAnother temporary line for spacing.\n\nA second stanza used only for visual testing.', true, 1),
('Sample Ghazal', 'sample-ghazal', 'ne', 'ghazal', 'Temporary excerpt for layout testing.', 'Temporary poem content used only to test typography, stanza spacing, and reading layout.\nAnother temporary line for spacing.\n\nA second stanza used only for visual testing.', true, 2),
('Sample Poem II', 'sample-poem-ii', 'en', 'poem', 'Temporary excerpt for layout testing.', 'Temporary poem content used only to test typography, stanza spacing, and reading layout.\nAnother temporary line for spacing.\n\nA second stanza used only for visual testing.', true, 3)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.notebook (
  title, slug, content, location, date, is_featured
) VALUES
('Observation I', 'observation-i', 'Some days are remembered because nothing extraordinary happened.', 'Manahari', '2024-01-15', true),
('Observation II', 'observation-ii', 'A place changes slowly when you begin to call it familiar.', 'South Korea', '2024-03-10', true),
('Observation III', 'observation-iii', 'Distance has a way of making small memories feel larger.', 'South Korea', '2024-06-22', true)
ON CONFLICT (slug) DO NOTHING;

-- ============================================================================
-- 6. Languages Table (Multilingual Poetry)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.languages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE, -- 'en', 'ne', 'hi', etc.
  name TEXT NOT NULL,        -- 'English', 'Nepali (नेपाली)'
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.languages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public languages are viewable by everyone."
  ON public.languages FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage languages."
  ON public.languages FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

INSERT INTO public.languages (code, name) VALUES 
  ('ne', 'Nepali (नेपाली)'),
  ('en', 'English'),
  ('hi', 'Hindi (हिन्दी)'),
  ('ko', 'Korean (한국어)'),
  ('ja', 'Japanese (日本語)'),
  ('mixed', 'Mixed (द्विभाषिक)')
ON CONFLICT (code) DO NOTHING;
