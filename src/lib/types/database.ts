export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Profile {
  id: number
  full_name: string
  short_name?: string | null
  introduction?: string | null
  biography?: string | null
  birth_place?: string | null
  location?: string | null
  profile_image?: string | null
  secondary_image?: string | null
  social_links?: Array<{ platform: string; url: string; label?: string }> | Json | null
  contact_email?: string | null
  created_at?: string
  updated_at?: string
}

export interface TranslationEntry {
  title: string
  content?: string | null
  first_line?: string | null
  full_poem?: string | null
  audio_url?: string | null
  written_location?: string | null
}

export interface Poem {
  published?: boolean
  id: string
  title: string
  slug: string
  language: string
  first_line?: string | null
  full_poem: string
  cover_image?: string | null
  audio_url?: string | null
  written_at?: string | null
  written_location?: string | null
  homepage_featured: boolean
  display_order: number
  translations?: Record<string, TranslationEntry> | null
  created_at?: string
  updated_at?: string
}

export interface Memory {
  published?: boolean
  id: string
  title?: string | null
  description?: string | null
  image: string
  date?: string | null
  location?: string | null
  quote_or_thought?: string | null
  is_featured: boolean
  display_order: number
  created_at?: string
  updated_at?: string
}

export interface NotebookEntry {
  published?: boolean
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

export interface Language {
  id: string
  code: string
  name: string
  created_at?: string
}

import type { City, Config, Month } from '../atmosphere/climate'
import type { Weather } from '../atmosphere/weather'
import type { SiteSettings } from '../queries/settings'

type Table<T> = { Row: T; Insert: Partial<T>; Update: Partial<T>; Relationships: [] }
export interface Database {
  public: {
    Tables: {
      profile: Table<Profile>
      poems: Table<Poem>
      memories: Table<Memory>
      notebook: Table<NotebookEntry>
      languages: Table<Language>
      site_settings: Table<SiteSettings & { active_location: number | null; atmosphere: Config | null }>
      atmosphere_locations: Table<City>
      climate_profiles: Table<{ location_id: number; months: Month[]; created_at: string }>
      weather_cache: Table<{
        location_id: number
        observation: Weather | null
        fetched_at: string | null
        retry_at: string
      }>
      atmosphere_draft: Table<{ id: number; location_id: number; config: Config }>
    }
    Views: Record<string, never>
    Functions: {
      feature_memories: { Args: { ids: string[] }; Returns: undefined }
      claim_weather: { Args: { city: number }; Returns: boolean }
    }
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
