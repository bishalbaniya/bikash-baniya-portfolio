import { createPublicClient, createClient } from '../supabase/server'
import type { NotebookEntry } from '../types/database'
import { dummyNotebookEntries } from '../dummy-content'

export async function getNotebookEntries(): Promise<{ docs: NotebookEntry[]; totalDocs: number }> {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('notebook')
      .select('*')
      .order('created_at', { ascending: false })

    if (error || !data || data.length === 0) {
      const fallbackDocs = dummyNotebookEntries.map((n) => ({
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
      return { docs: fallbackDocs, totalDocs: fallbackDocs.length }
    }

    return { docs: data as NotebookEntry[], totalDocs: data.length }
  } catch (error) {
    console.error('[getNotebookEntries] Error fetching notebook:', error)
    return { docs: [], totalDocs: 0 }
  }
}

export async function getNotebookEntryBySlug(slug: string): Promise<NotebookEntry | null> {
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
    return null
  }
}

export async function getFeaturedNotebookEntries(): Promise<{ docs: NotebookEntry[]; totalDocs: number }> {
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
    return { docs: [], totalDocs: 0 }
  }
}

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
