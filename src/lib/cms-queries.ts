import type { Poems, NotebookEntries, Profile, SiteSettings } from './cms-types'
import { getProfile as fetchProfile } from './queries/profile'
import { getPoems as fetchPoems } from './queries/poems'
import {
  getNotebookEntries as fetchNotebook,
  getNotebookEntryBySlug as fetchNotebookBySlug,
} from './queries/notebook'
import { getSiteSettings as fetchSettings } from './queries/settings'

export async function getSiteProfile(): Promise<Profile | null> {
  const profile = await fetchProfile()
  if (!profile) return null

  return {
    id: profile.id,
    fullName: profile.full_name,
    shortName: profile.short_name || 'Bikash',
    shortIntroduction: profile.introduction,
    biography: profile.biography,
    heroPortrait: profile.profile_image || undefined,
    secondaryPortrait: profile.secondary_image || undefined,
    origin: {
      place: profile.birth_place || 'Manahari, Makawanpur, Nepal',
      school: 'Rastriya Rotary School',
      schoolLocation: 'Manahari-7, Makawanpur',
    },
    socialLinks: Array.isArray(profile.social_links)
      ? (profile.social_links as unknown as Array<{ platform: string; url: string; label?: string }>)
      : [],
    contactEmail: profile.contact_email || undefined,
    updatedAt: profile.updated_at,
    createdAt: profile.created_at,
  }
}

export async function getPoems(): Promise<{ docs: Poems[]; totalDocs: number }> {
  const { docs, totalDocs } = await fetchPoems()
  return {
    docs: docs.map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      language: p.language,
      poemType: 'poem',
      excerpt: p.first_line,
      body: p.full_poem,
      coverImage: p.cover_image || undefined,
      audioReading: p.audio_url || undefined,
      writtenAt: p.written_at || undefined,
      writtenLocation: p.written_location || undefined,
      featured: p.homepage_featured,
      featuredOrder: p.display_order,
      updatedAt: p.updated_at,
      createdAt: p.created_at,
    })),
    totalDocs,
  }
}

export async function getNotebookEntries(): Promise<{ docs: NotebookEntries[]; totalDocs: number }> {
  const { docs: records, totalDocs } = await fetchNotebook()
  const docs = [...records].sort((a, b) =>
    (b.date || b.created_at || '').localeCompare(a.date || a.created_at || ''),
  )
  return {
    docs: docs.map((n) => ({
      id: n.id,
      title: n.title,
      slug: n.slug,
      content: n.content,
      language: n.language || 'en',
      entryDate: n.date || undefined,
      location: n.location || undefined,
      featured: n.is_featured,
      image: n.cover_image || undefined,
      updatedAt: n.updated_at,
      createdAt: n.created_at,
    })),
    totalDocs,
  }
}

export async function getNotebookEntryBySlug(slug: string): Promise<NotebookEntries | null> {
  const n = await fetchNotebookBySlug(slug)
  if (!n) return null

  return {
    id: n.id,
    title: n.title,
    slug: n.slug,
    content: n.content,
    language: n.language || 'en',
    entryDate: n.date || undefined,
    location: n.location || undefined,
    featured: n.is_featured,
    image: n.cover_image || undefined,
    updatedAt: n.updated_at,
    createdAt: n.created_at,
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const settings = await fetchSettings()
  return (settings as unknown as SiteSettings) || null
}
