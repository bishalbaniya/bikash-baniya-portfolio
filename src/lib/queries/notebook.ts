import { cache } from 'react'
import { createPublicClient, createClient, isSupabaseConfigured } from '../supabase/server'
import type { NotebookEntry } from '../types/database'

export const getNotebookEntries = cache(async function getNotebookEntries(): Promise<{ docs: NotebookEntry[]; totalDocs: number }> {
  if (!isSupabaseConfigured()) {
    return { docs: [], totalDocs: 0 }
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('notebook')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[getNotebookEntries] Error fetching notebook:', error.message)
      return { docs: [], totalDocs: 0 }
    }

    return { docs: (data || []) as NotebookEntry[], totalDocs: data?.length || 0 }
  } catch (error) {
    console.error('[getNotebookEntries] Error fetching notebook:', error)
    return { docs: [], totalDocs: 0 }
  }
})

export const getNotebookEntryBySlug = cache(async function getNotebookEntryBySlug(slug: string): Promise<NotebookEntry | null> {
  if (!isSupabaseConfigured()) {
    return null
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('notebook')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()

    if (error || !data) {
      return null
    }

    return data as NotebookEntry
  } catch (error) {
    console.error('[getNotebookEntryBySlug] Error:', error)
    return null
  }
})

export const getFeaturedNotebookEntries = cache(async function getFeaturedNotebookEntries(): Promise<{ docs: NotebookEntry[]; totalDocs: number }> {
  if (!isSupabaseConfigured()) {
    return { docs: [], totalDocs: 0 }
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('notebook')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('[getFeaturedNotebookEntries] Error:', error.message)
      return { docs: [], totalDocs: 0 }
    }

    return { docs: (data || []) as NotebookEntry[], totalDocs: data?.length || 0 }
  } catch (error) {
    console.error('[getFeaturedNotebookEntries] Error:', error)
    return { docs: [], totalDocs: 0 }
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
