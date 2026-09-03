-- ==============================================================================
-- Bikash Baniya Portfolio — Unified Clean Production Database Schema
-- Version: 2026-09-03
-- 
-- Description:
-- Consolidated single migration script to initialize the entire PostgreSQL database.
-- Contains clean tables, indexes, Row Level Security (RLS) policies, and default seeds.
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 2. Tables Definitions
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- Profile Table (Single-row identity & chapter metadata)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS profile (
  id integer PRIMARY KEY DEFAULT 1,
  full_name text NOT NULL DEFAULT 'Bikash Baniya',
  short_name text,
  headline text,
  introduction text,
  biography text,
  profile_image text,
  secondary_image text,
  birth_place text DEFAULT 'Manahari, Nepal',
  location text DEFAULT 'South Korea',
  contact_email text,
  current_chapter_label text DEFAULT 'Current Chapter',
  current_chapter_description text,
  closing_statement text,
  social_links jsonb DEFAULT '{
    "chapter_badge": "Current Chapter",
    "chapter_subtitle": "A continuation in motion",
    "chapter_status": "Present",
    "chapter_sublocation": "South Korea",
    "epilogue_label": "Epilogue",
    "epilogue_quote": "Every page turned is a road travelled; every road travelled becomes a verse.",
    "epilogue_author": "Bikash Baniya",
    "featured_memory_ids": []
  }'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT profile_singleton CHECK (id = 1)
);

-- ------------------------------------------------------------------------------
-- Site Settings Table (SEO, Favicon, Audio Background)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS site_settings (
  id integer PRIMARY KEY DEFAULT 1,
  site_title text NOT NULL DEFAULT 'Bikash Baniya',
  site_description text DEFAULT 'A personal website of Bikash Baniya — poet, student, and voyager.',
  author_name text DEFAULT 'Bikash Baniya',
  favicon_url text,
  background_music_url text DEFAULT 'https://res.cloudinary.com/ereqj4va/video/upload/v1788409709/bikash-audio/calm-journal.mp3',
  background_music_enabled boolean DEFAULT true,
  seo_defaults jsonb DEFAULT '{
    "metaTitle": "Bikash Baniya",
    "metaDescription": "The personal website, journey, poetry, and memories of Bikash Baniya."
  }'::jsonb,
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT settings_singleton CHECK (id = 1)
);

-- ------------------------------------------------------------------------------
-- Journey Milestones Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS journey (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  year text,
  chapter text NOT NULL,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  short_story text,
  full_story text,
  location text,
  institution text,
  academic_result_label text,
  academic_result_value text,
  cover_image text,
  gallery_images jsonb DEFAULT '[]'::jsonb,
  display_order integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  related_memories uuid[] DEFAULT '{}',
  related_poems uuid[] DEFAULT '{}',
  related_notebook uuid[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- Poems Table (No poem_type)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS poems (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  language text NOT NULL DEFAULT 'ne',
  first_line text,
  full_poem text NOT NULL,
  cover_image text,
  audio_url text,
  written_at text,
  written_location text,
  homepage_featured boolean DEFAULT false,
  display_order integer DEFAULT 0,
  translations jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- Memories & Gallery Fragments Table (No category)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS memories (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  title text,
  description text,
  image text NOT NULL,
  date text,
  location text,
  quote_or_thought text,
  is_featured boolean DEFAULT false,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- Notebook Entries Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS notebook (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  content text NOT NULL,
  cover_image text,
  date text,
  location text,
  language text DEFAULT 'en',
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- Languages Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS languages (
  code text PRIMARY KEY,
  name text NOT NULL,
  native_name text,
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ==============================================================================
-- 3. Performance Indexes
-- ==============================================================================

CREATE INDEX IF NOT EXISTS idx_journey_display_order ON journey(display_order);
CREATE INDEX IF NOT EXISTS idx_journey_slug ON journey(slug);
CREATE INDEX IF NOT EXISTS idx_journey_is_featured ON journey(is_featured);

CREATE INDEX IF NOT EXISTS idx_poems_display_order ON poems(display_order);
CREATE INDEX IF NOT EXISTS idx_poems_slug ON poems(slug);
CREATE INDEX IF NOT EXISTS idx_poems_homepage_featured ON poems(homepage_featured);
CREATE INDEX IF NOT EXISTS idx_poems_language ON poems(language);

CREATE INDEX IF NOT EXISTS idx_memories_display_order ON memories(display_order);
CREATE INDEX IF NOT EXISTS idx_memories_is_featured ON memories(is_featured);

CREATE INDEX IF NOT EXISTS idx_notebook_slug ON notebook(slug);
CREATE INDEX IF NOT EXISTS idx_notebook_is_featured ON notebook(is_featured);

-- ==============================================================================
-- 4. Row Level Security (RLS) Configuration
-- ==============================================================================

ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE journey ENABLE ROW LEVEL SECURITY;
ALTER TABLE poems ENABLE ROW LEVEL SECURITY;
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE notebook ENABLE ROW LEVEL SECURITY;
ALTER TABLE languages ENABLE ROW LEVEL SECURITY;

-- Read & Write policies: Full access for web visitors (read) and admin dashboard (read & write)
DO $$
BEGIN
  -- Profile
  DROP POLICY IF EXISTS "Public profile read" ON profile;
  CREATE POLICY "Public profile read" ON profile FOR SELECT USING (true);
  DROP POLICY IF EXISTS "Auth profile write" ON profile;
  DROP POLICY IF EXISTS "Public profile write" ON profile;
  CREATE POLICY "Public profile write" ON profile FOR ALL USING (true) WITH CHECK (true);

  -- Site Settings
  DROP POLICY IF EXISTS "Public site_settings read" ON site_settings;
  CREATE POLICY "Public site_settings read" ON site_settings FOR SELECT USING (true);
  DROP POLICY IF EXISTS "Auth site_settings write" ON site_settings;
  DROP POLICY IF EXISTS "Public site_settings write" ON site_settings;
  CREATE POLICY "Public site_settings write" ON site_settings FOR ALL USING (true) WITH CHECK (true);

  -- Journey
  DROP POLICY IF EXISTS "Public journey read" ON journey;
  CREATE POLICY "Public journey read" ON journey FOR SELECT USING (true);
  DROP POLICY IF EXISTS "Auth journey write" ON journey;
  DROP POLICY IF EXISTS "Public journey write" ON journey;
  CREATE POLICY "Public journey write" ON journey FOR ALL USING (true) WITH CHECK (true);

  -- Poems
  DROP POLICY IF EXISTS "Public poems read" ON poems;
  CREATE POLICY "Public poems read" ON poems FOR SELECT USING (true);
  DROP POLICY IF EXISTS "Auth poems write" ON poems;
  DROP POLICY IF EXISTS "Public poems write" ON poems;
  CREATE POLICY "Public poems write" ON poems FOR ALL USING (true) WITH CHECK (true);

  -- Memories
  DROP POLICY IF EXISTS "Public memories read" ON memories;
  CREATE POLICY "Public memories read" ON memories FOR SELECT USING (true);
  DROP POLICY IF EXISTS "Auth memories write" ON memories;
  DROP POLICY IF EXISTS "Public memories write" ON memories;
  CREATE POLICY "Public memories write" ON memories FOR ALL USING (true) WITH CHECK (true);

  -- Notebook
  DROP POLICY IF EXISTS "Public notebook read" ON notebook;
  CREATE POLICY "Public notebook read" ON notebook FOR SELECT USING (true);
  DROP POLICY IF EXISTS "Auth notebook write" ON notebook;
  DROP POLICY IF EXISTS "Public notebook write" ON notebook;
  CREATE POLICY "Public notebook write" ON notebook FOR ALL USING (true) WITH CHECK (true);

  -- Languages
  DROP POLICY IF EXISTS "Public languages read" ON languages;
  CREATE POLICY "Public languages read" ON languages FOR SELECT USING (true);
  DROP POLICY IF EXISTS "Auth languages write" ON languages;
  DROP POLICY IF EXISTS "Public languages write" ON languages;
  CREATE POLICY "Public languages write" ON languages FOR ALL USING (true) WITH CHECK (true);
END $$;

-- ------------------------------------------------------------------------------
-- Role Privileges (Grants schema and table permissions to Supabase API roles)
-- ------------------------------------------------------------------------------
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO anon, authenticated, service_role;

-- ==============================================================================
-- 5. Default Seed Data
-- ==============================================================================

-- Initial profile
INSERT INTO profile (
  id,
  full_name,
  headline,
  introduction,
  birth_place,
  location,
  current_chapter_label,
  current_chapter_description,
  closing_statement
) VALUES (
  1,
  'Bikash Baniya',
  'From the hills of Nepal to the vibrant streets of South Korea',
  'A student, voyager, and writer carrying memories from Manahari to Seoul.',
  'Manahari, Nepal',
  'South Korea',
  'Current Chapter',
  'Living, studying, and writing in South Korea.',
  '“Every page turned is a road travelled; every road travelled becomes a verse.”'
) ON CONFLICT (id) DO NOTHING;

-- Initial site settings
INSERT INTO site_settings (
  id,
  site_title,
  site_description,
  author_name,
  background_music_url,
  background_music_enabled
) VALUES (
  1,
  'Bikash Baniya',
  'The personal website, journey, poetry, and memories of Bikash Baniya.',
  'Bikash Baniya',
  'https://res.cloudinary.com/ereqj4va/video/upload/v1788409709/bikash-audio/calm-journal.mp3',
  true
) ON CONFLICT (id) DO NOTHING;

-- Default languages
INSERT INTO languages (code, name, native_name, is_active, display_order)
VALUES
  ('ne', 'Nepali', 'नेपाली', true, 1),
  ('en', 'English', 'English', true, 2),
  ('ko', 'Korean', '한국어', true, 3)
ON CONFLICT (code) DO NOTHING;
