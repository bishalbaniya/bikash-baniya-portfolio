import { cache } from 'react'
import { createPublicClient, isSupabaseConfigured } from '../supabase/server'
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
