import { cache } from 'react'
import { createPublicClient, createClient, isSupabaseConfigured } from '../supabase/server'
import type { NotebookEntry } from '../types/database'
import { dummyNotebookEntries } from '../dummy-content'

const fallbackNotebookDocs: NotebookEntry[] = dummyNotebookEntries.map((n) => ({
  id: String(n.id),
  title: n.title,
  slug: n.slug,
  content: n.content,
  cover_image: undefined,
  date: n.entryDate,
  location: n.location,
  language: n.language,
  is_featured: n.featured,
  created_at: n.createdAt,
  updated_at: n.updatedAt,
})) as NotebookEntry[]

export const getNotebookEntries = cache(async function getNotebookEntries(): Promise<{ docs: NotebookEntry[]; totalDocs: number }> {
  if (!isSupabaseConfigured()) {
    return { docs: fallbackNotebookDocs, totalDocs: fallbackNotebookDocs.length }
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('notebook')
      .select('*')
      .order('created_at', { ascending: false })

    if (error || !data || data.length === 0) {
      return { docs: fallbackNotebookDocs, totalDocs: fallbackNotebookDocs.length }
    }

    return { docs: data as NotebookEntry[], totalDocs: data.length }
  } catch (error) {
    console.error('[getNotebookEntries] Error fetching notebook:', error)
    return { docs: fallbackNotebookDocs, totalDocs: fallbackNotebookDocs.length }
  }
})

export const getNotebookEntryBySlug = cache(async function getNotebookEntryBySlug(slug: string): Promise<NotebookEntry | null> {
  if (!isSupabaseConfigured()) {
    return fallbackNotebookDocs.find((n) => n.slug === slug) || null
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('notebook')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()

    if (error || !data) {
      const { docs } = await getNotebookEntries()
      return docs.find((n) => n.slug === slug) || null
    }

    return data as NotebookEntry
  } catch (error) {
    console.error('[getNotebookEntryBySlug] Error:', error)
    return fallbackNotebookDocs.find((n) => n.slug === slug) || null
  }
})

export const getFeaturedNotebookEntries = cache(async function getFeaturedNotebookEntries(): Promise<{ docs: NotebookEntry[]; totalDocs: number }> {
  if (!isSupabaseConfigured()) {
    const featured = fallbackNotebookDocs.filter((n) => n.is_featured)
    return { docs: featured.length > 0 ? featured : fallbackNotebookDocs.slice(0, 6), totalDocs: featured.length }
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('notebook')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })

    if (error || !data || data.length === 0) {
      const all = await getNotebookEntries()
      return { docs: all.docs.slice(0, 6), totalDocs: all.docs.length }
    }

    return { docs: data as NotebookEntry[], totalDocs: data.length }
  } catch (error) {
    console.error('[getFeaturedNotebookEntries] Error:', error)
    return { docs: fallbackNotebookDocs.slice(0, 6), totalDocs: fallbackNotebookDocs.length }
  }
})

export async function createNotebookEntry(entry: Partial<NotebookEntry>): Promise<{ success: boolean; data?: NotebookEntry; error?: string }> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('notebook')
      .insert([entry])
      .select()
      .single()

    if (error) return { success: false, error: error.message }
    return { success: true, data: data as NotebookEntry }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : 'Error creating notebook entry' }
  }
}

export async function updateNotebookEntry(id: string, entry: Partial<NotebookEntry>): Promise<{ success: boolean; data?: NotebookEntry; error?: string }> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('notebook')
      .update(entry)
      .eq('id', id)
      .select()
      .single()

    if (error) return { success: false, error: error.message }
    return { success: true, data: data as NotebookEntry }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : 'Error updating notebook entry' }
  }
}

export async function deleteNotebookEntry(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const { error } = await supabase
      .from('notebook')
      .delete()
      .eq('id', id)

    if (error) return { success: false, error: error.message }
    return { success: true }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : 'Error deleting notebook entry' }
  }
}
