import type { Where } from 'payload'
import type { Config } from '../../payload-types'
import type {
  Poems,
  JourneyEntries,
  GalleryItems,
  NotebookEntries,
  Profile,
  SiteSettings,
} from './cms-types'
import { features } from './features'
import {
  dummyProfile,
  dummyJourneyEntries,
  dummyPoems,
  dummyGalleryItems,
  dummyNotebookEntries,
  dummySiteSettings,
} from './dummy-content'

type GlobalSlug = keyof Config['globals']

function isNonEmptyArray<T>(value: T[] | undefined | null): value is T[] {
  return Array.isArray(value) && value.length > 0
}

export async function globalQuery<T>(slug: GlobalSlug) {
  const { cms } = await import('./cms')
  const result = await cms.global<T>(slug)
  if (result) return result
  if (!features.useDummyContent) return null

  if (slug === 'profile') return dummyProfile as T
  if (slug === 'site-settings') return dummySiteSettings as T
  return null
}

export async function collectionQuery<T>(
  collection: string,
  options?: {
    where?: Where
    limit?: number
    sort?: string
  },
) {
  const { cms } = await import('./cms')
  const result = await cms.collection<T>(collection, options?.where, options?.limit, options?.sort)
  if (isNonEmptyArray(result.docs)) return result
  if (!features.useDummyContent) return result

  if (collection === 'journey-entries') return { docs: dummyJourneyEntries as T[], totalDocs: dummyJourneyEntries.length }
  if (collection === 'poems') return { docs: dummyPoems as T[], totalDocs: dummyPoems.length }
  if (collection === 'gallery-items') return { docs: dummyGalleryItems as T[], totalDocs: dummyGalleryItems.length }
  if (collection === 'notebook-entries') return { docs: dummyNotebookEntries as T[], totalDocs: dummyNotebookEntries.length }
  return result
}

export async function getFeaturedPoems() {
  return collectionQuery<Poems>('poems', {
    where: { featured: { equals: true } },
    limit: 6,
    sort: 'featuredOrder',
  })
}

export async function getJourneyEntries() {
  return collectionQuery<JourneyEntries>('journey-entries', {
    sort: 'displayOrder',
    limit: 100,
  })
}

export async function getFeaturedGalleryItems() {
  return collectionQuery<GalleryItems>('gallery-items', {
    where: { featured: { equals: true } },
    sort: 'displayOrder',
    limit: 24,
  })
}

export async function getFeaturedNotebookEntries() {
  return collectionQuery<NotebookEntries>('notebook-entries', {
    where: { featured: { equals: true } },
    sort: 'updatedAt',
    limit: 6,
  })
}

export async function getSiteProfile() {
  return globalQuery<Profile>('profile')
}

export async function getSiteSettings() {
  return globalQuery<SiteSettings>('site-settings')
}

export async function getPoemBySlug(slug: string) {
  const { cms } = await import('./cms')
  const result = await cms.findBySlug<Poems>('poems', slug)
  if (result) return result
  if (!features.useDummyContent) return null
  return dummyPoems.find((poem) => poem.slug === slug) || dummyPoems[0] || null
}

export async function getPoems() {
  return collectionQuery<Poems>('poems', {
    sort: 'featuredOrder',
    limit: 100,
  })
}

export async function getNotebookEntryBySlug(slug: string) {
  const { cms } = await import('./cms')
  const result = await cms.findBySlug<NotebookEntries>('notebook-entries', slug)
  if (result) return result
  if (!features.useDummyContent) return null
  return dummyNotebookEntries.find((entry) => entry.slug === slug) || null
}

export async function getNotebookEntries() {
  return collectionQuery<NotebookEntries>('notebook-entries', {
    sort: 'entryDate',
    limit: 100,
  })
}

export async function getGalleryItems() {
  return collectionQuery<GalleryItems>('gallery-items', {
    sort: 'displayOrder',
    limit: 100,
  })
}
