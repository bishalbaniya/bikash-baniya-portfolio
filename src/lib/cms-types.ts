import type { SiteSettings as DBSiteSettings } from './queries/settings'

export type MediaLike =
  | {
      url?: string | null
      filename?: string | null
      alt?: string | null
      mimeType?: string | null
    }
  | string
  | number
  | null
  | undefined

export interface Profile {
  id?: number | string
  fullName: string
  shortName?: string | null
  shortIntroduction?: string | null
  biography?: string | { root: { children: Array<{ text?: string }> } } | null
  heroPortrait?: MediaLike
  secondaryPortrait?: MediaLike
  origin?: {
    place?: string | null
    school?: string | null
    schoolLocation?: string | null
  }
  currentChapter?: {
    label?: string | null
    description?: string | null
  }
  socialLinks?: Array<{ platform: string; url: string; label?: string }> | null
  contactEmail?: string | null
  updatedAt?: string
  createdAt?: string
}

export interface JourneyEntries {
  id: string | number
  title: string
  slug: string
  chapter: string
  summary?: string | null
  story?: string | { root: { children: Array<{ text?: string }> } } | null
  yearLabel?: string | null
  displayOrder?: number
  featured?: boolean
  primaryImage?: MediaLike
  institution?: string | null
  location?: string | null
  academicResult?: {
    label?: string | null
    value?: string | null
  } | null
  startDate?: string | null
  endDate?: string | null
  updatedAt?: string
  createdAt?: string
}

export interface Poems {
  id: string | number
  title: string
  slug: string
  poemType: string
  language: string
  excerpt?: string | null
  writtenAt?: string | null
  writtenLocation?: string | null
  featured?: boolean
  featuredOrder?: number
  body?: string | { root: { children: Array<{ text?: string }> } } | null
  audioReading?: MediaLike
  coverImage?: MediaLike
  updatedAt?: string
  createdAt?: string
}

export interface GalleryItems {
  id: string | number
  title?: string | null
  category: string
  location?: string | null
  capturedAt?: string | null
  caption?: string | null
  quoteOrThought?: string | null
  featured?: boolean
  displayOrder?: number
  image?: MediaLike
  relatedPoem?: string | null
  updatedAt?: string
  createdAt?: string
}

export interface NotebookEntries {
  id: string | number
  title?: string | null
  slug: string
  content: string
  language?: string | null
  entryDate?: string | null
  location?: string | null
  featured?: boolean
  image?: MediaLike
  updatedAt?: string
  createdAt?: string
}

export type SiteSettings = DBSiteSettings
export type Media = MediaLike
