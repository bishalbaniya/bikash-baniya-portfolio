import { createPublicClient, createClient } from '../supabase/server'
import type { Memory } from '../types/database'
import { dummyGalleryItems } from '../dummy-content'

export async function getMemories(): Promise<{ docs: Memory[]; totalDocs: number }> {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('memories')
      .select('*')
      .order('display_order', { ascending: true })

    if (error || !data || data.length === 0) {
      const fallbackDocs = dummyGalleryItems.map((m) => ({
        id: String(m.id),
        title: m.title,
        description: m.caption,
        image: typeof m.image === 'object' && m.image && 'url' in m.image ? (m.image.url as string) : '',
        date: m.capturedAt,
        location: m.location,
        category: m.category,
        quote_or_thought: m.quoteOrThought,
        is_featured: m.featured,
        display_order: m.displayOrder,
        created_at: m.createdAt,
        updated_at: m.updatedAt,
      })) as Memory[]
      return { docs: fallbackDocs, totalDocs: fallbackDocs.length }
    }

    return { docs: data as Memory[], totalDocs: data.length }
  } catch (error) {
    console.error('[getMemories] Error fetching memories:', error)
    return { docs: [], totalDocs: 0 }
  }
}

export async function getFeaturedMemories(): Promise<{ docs: Memory[]; totalDocs: number }> {
  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('memories')
      .select('*')
      .eq('is_featured', true)
      .order('display_order', { ascending: true })

    if (error || !data || data.length === 0) {
      const all = await getMemories()
      return { docs: all.docs.slice(0, 6), totalDocs: all.docs.length }
    }

    return { docs: data as Memory[], totalDocs: data.length }
  } catch (error) {
    console.error('[getFeaturedMemories] Error:', error)
    return { docs: [], totalDocs: 0 }
  }
}

export async function createMemory(memory: Partial<Memory>): Promise<{ success: boolean; data?: Memory; error?: string }> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('memories')
      .insert([memory])
      .select()
      .single()

    if (error) return { success: false, error: error.message }
    return { success: true, data: data as Memory }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : 'Error creating memory' }
  }
}

export async function updateMemory(id: string, memory: Partial<Memory>): Promise<{ success: boolean; data?: Memory; error?: string }> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('memories')
      .update(memory)
      .eq('id', id)
      .select()
      .single()

    if (error) return { success: false, error: error.message }
    return { success: true, data: data as Memory }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : 'Error updating memory' }
  }
}

export async function deleteMemory(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const { error } = await supabase
      .from('memories')
      .delete()
      .eq('id', id)

    if (error) return { success: false, error: error.message }
    return { success: true }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : 'Error deleting memory' }
  }
}
