export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Profile {
  id: number
  full_name: string
  short_name?: string | null
  introduction?: string | null
  biography?: string | null
  current_chapter_label?: string | null
  current_chapter_description?: string | null
  birth_place?: string | null
  location?: string | null
  profile_image?: string | null
  secondary_image?: string | null
  social_links?: Array<{ platform: string; url: string; label?: string }> | Json | null
  contact_email?: string | null
  created_at?: string
  updated_at?: string
}

export interface JourneyEntry {
  id: string
  year?: string | null
  chapter: string
  title: string
  slug: string
  short_story?: string | null
  full_story?: string | null
  location?: string | null
  institution?: string | null
  academic_result_label?: string | null
  academic_result_value?: string | null
  cover_image?: string | null
  gallery_images?: string[] | Json | null
  display_order: number
  is_featured: boolean
  created_at?: string
  updated_at?: string
}

export interface Poem {
  id: string
  title: string
  slug: string
  language: 'en' | 'ne' | 'mixed' | string
  poem_type: 'poem' | 'ghazal' | 'other' | string
  first_line?: string | null
  full_poem: string
  cover_image?: string | null
  audio_url?: string | null
  written_at?: string | null
  written_location?: string | null
  homepage_featured: boolean
  display_order: number
  created_at?: string
  updated_at?: string
}

export interface Memory {
  id: string
  title?: string | null
  description?: string | null
  image: string
  date?: string | null
  location?: string | null
  category: 'manahari' | 'school' | 'places' | 'korea' | 'friends' | 'other' | string
  quote_or_thought?: string | null
  is_featured: boolean
  display_order: number
  created_at?: string
  updated_at?: string
}

export interface NotebookEntry {
  id: string
  title: string
  slug: string
  content: string
  cover_image?: string | null
  date?: string | null
  location?: string | null
  language?: string | null
  is_featured: boolean
  created_at?: string
  updated_at?: string
}

export interface Database {
  public: {
    Tables: {
      profile: {
        Row: Profile
        Insert: Partial<Profile>
        Update: Partial<Profile>
      }
      journey: {
        Row: JourneyEntry
        Insert: Partial<JourneyEntry>
        Update: Partial<JourneyEntry>
      }
      poems: {
        Row: Poem
        Insert: Partial<Poem>
        Update: Partial<Poem>
      }
      memories: {
        Row: Memory
        Insert: Partial<Memory>
        Update: Partial<Memory>
      }
      notebook: {
        Row: NotebookEntry
        Insert: Partial<NotebookEntry>
        Update: Partial<NotebookEntry>
      }
    }
  }
}
