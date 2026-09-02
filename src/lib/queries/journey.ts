import { cache } from 'react'
import { createPublicClient, createClient, isSupabaseConfigured } from '../supabase/server'
import type { JourneyEntry, Poem, Memory, NotebookEntry } from '../types/database'
import { dummyJourneyEntries } from '../dummy-content'

const fallbackJourneyDocs: JourneyEntry[] = dummyJourneyEntries.map((e) => ({
  id: String(e.id),
  year: e.yearLabel,
  chapter: e.chapter,
  title: e.title,
  slug: e.slug,
  short_story: e.summary,
  full_story: typeof e.story === 'string' ? e.story : e.summary,
  location: e.location,
  institution: e.institution,
  academic_result_label: (e as { academicResult?: { label?: string; value?: string } }).academicResult?.label,
  academic_result_value: (e as { academicResult?: { label?: string; value?: string } }).academicResult?.value,
  cover_image: typeof e.primaryImage === 'object' && e.primaryImage && 'url' in e.primaryImage ? (e.primaryImage.url as string) : undefined,
  gallery_images: [],
  related_memories: [],
  related_poems: [],
  related_notebook: [],
  display_order: e.displayOrder,
  is_featured: e.featured,
  created_at: e.createdAt,
  updated_at: e.updatedAt,
})) as JourneyEntry[]

export const getJourneyEntries = cache(async function getJourneyEntries(): Promise<{ docs: JourneyEntry[]; totalDocs: number }> {
  if (!isSupabaseConfigured()) {
    return { docs: fallbackJourneyDocs, totalDocs: fallbackJourneyDocs.length }
  }
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('journey')
      .select('*')
      .order('display_order', { ascending: true })
    if (error || !data || data.length === 0) {
      return { docs: fallbackJourneyDocs, totalDocs: fallbackJourneyDocs.length }
    }
    return { docs: data as JourneyEntry[], totalDocs: data.length }
  } catch (error) {
    console.error('[getJourneyEntries] Error:', error)
    return { docs: fallbackJourneyDocs, totalDocs: fallbackJourneyDocs.length }
  }
})

export const getJourneyEntryBySlug = cache(async function getJourneyEntryBySlug(slug: string): Promise<JourneyEntry | null> {
  if (!isSupabaseConfigured()) {
    return fallbackJourneyDocs.find((e) => e.slug === slug) || null
  }
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('journey')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
    if (error || !data) {
      const { docs } = await getJourneyEntries()
      return docs.find((e) => e.slug === slug) || null
    }
    return data as JourneyEntry
  } catch (error) {
    console.error('[getJourneyEntryBySlug] Error:', error)
    return null
  }
})

export interface JourneyRelatedContent {
  poems: Poem[]
  memories: Memory[]
  notebook: NotebookEntry[]
}

/**
 * Resolves the uuid[] arrays on a journey entry into full objects.
 * Returns empty arrays when not configured or columns don't exist yet (before migration).
 */
export async function getJourneyRelatedContent(entry: JourneyEntry): Promise<JourneyRelatedContent> {
  const empty: JourneyRelatedContent = { poems: [], memories: [], notebook: [] }
  if (!isSupabaseConfigured()) return empty

  const poemIds = entry.related_poems?.filter(Boolean) ?? []
  const memoryIds = entry.related_memories?.filter(Boolean) ?? []
  const notebookIds = entry.related_notebook?.filter(Boolean) ?? []

  if (poemIds.length === 0 && memoryIds.length === 0 && notebookIds.length === 0) return empty

  try {
    const supabase = createPublicClient()
    const [poemsRes, memoriesRes, notebookRes] = await Promise.all([
      poemIds.length > 0
        ? supabase.from('poems').select('id,title,slug,language,poem_type,first_line,audio_url,written_at,written_location,display_order,homepage_featured,full_poem').in('id', poemIds)
        : Promise.resolve({ data: [] as Poem[] }),
      memoryIds.length > 0
        ? supabase.from('memories').select('*').in('id', memoryIds)
        : Promise.resolve({ data: [] as Memory[] }),
      notebookIds.length > 0
        ? supabase.from('notebook').select('id,title,slug,content,date,location').in('id', notebookIds)
        : Promise.resolve({ data: [] as NotebookEntry[] }),
    ])
    return {
      poems: (poemsRes.data as Poem[]) || [],
      memories: (memoriesRes.data as Memory[]) || [],
      notebook: (notebookRes.data as NotebookEntry[]) || [],
    }
  } catch { return empty }
}

export async function createJourneyEntry(entry: Partial<JourneyEntry>): Promise<{ success: boolean; data?: JourneyEntry; error?: string }> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from('journey').insert([entry]).select().single()
    if (error) return { success: false, error: error.message }
    return { success: true, data: data as JourneyEntry }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : 'Error creating journey entry' }
  }
}

export async function updateJourneyEntry(id: string, entry: Partial<JourneyEntry>): Promise<{ success: boolean; data?: JourneyEntry; error?: string }> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from('journey').update(entry).eq('id', id).select().single()
    if (error) return { success: false, error: error.message }
    return { success: true, data: data as JourneyEntry }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : 'Error updating journey entry' }
  }
}

export async function deleteJourneyEntry(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const { error } = await supabase.from('journey').delete().eq('id', id)
    if (error) return { success: false, error: error.message }
    return { success: true }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : 'Error deleting journey entry' }
  }
}
