import { cache } from 'react'
import { createPublicClient, createClient, isSupabaseConfigured } from '../supabase/server'
import type { Memory } from '../types/database'
import { dummyGalleryItems } from '../dummy-content'

const fallbackMemoryDocs: Memory[] = dummyGalleryItems.map((m) => ({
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

export const getMemories = cache(async function getMemories(): Promise<{ docs: Memory[]; totalDocs: number }> {
  if (!isSupabaseConfigured()) {
    return { docs: fallbackMemoryDocs, totalDocs: fallbackMemoryDocs.length }
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('memories')
      .select('*')
      .order('display_order', { ascending: true })

    if (error || !data || data.length === 0) {
      return { docs: fallbackMemoryDocs, totalDocs: fallbackMemoryDocs.length }
    }

    return { docs: data as Memory[], totalDocs: data.length }
  } catch (error) {
    console.error('[getMemories] Error fetching memories:', error)
    return { docs: fallbackMemoryDocs, totalDocs: fallbackMemoryDocs.length }
  }
})

export const getMemoryById = cache(async function getMemoryById(id: string): Promise<Memory | null> {
  if (!isSupabaseConfigured()) {
    return fallbackMemoryDocs.find((m) => m.id === id) || fallbackMemoryDocs[0] || null
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('memories')
      .select('*')
      .eq('id', id)
      .maybeSingle()

    if (error || !data) {
      const all = await getMemories()
      return all.docs.find((m) => m.id === id) || null
    }

    return data as Memory
  } catch (error) {
    console.error('[getMemoryById] Error:', error)
    return fallbackMemoryDocs.find((m) => m.id === id) || null
  }
})

export const getFeaturedMemories = cache(async function getFeaturedMemories(): Promise<{ docs: Memory[]; totalDocs: number }> {
  if (!isSupabaseConfigured()) {
    const featured = fallbackMemoryDocs.filter((m) => m.is_featured)
    return { docs: featured.length > 0 ? featured.slice(0, 3) : fallbackMemoryDocs.slice(0, 3), totalDocs: fallbackMemoryDocs.length }
  }

  try {
    const supabase = createPublicClient()
    const [memoriesRes, profileRes] = await Promise.all([
      supabase.from('memories').select('*').eq('is_featured', true).order('display_order', { ascending: true }),
      supabase.from('profile').select('social_links').eq('id', 1).maybeSingle(),
    ])

    const meta =
      profileRes.data?.social_links &&
      typeof profileRes.data.social_links === 'object' &&
      !Array.isArray(profileRes.data.social_links)
        ? (profileRes.data.social_links as Record<string, any>)
        : {}

    const featuredIds: string[] = Array.isArray(meta.featured_memory_ids) ? meta.featured_memory_ids : []
    let data = (memoriesRes.data as Memory[]) || []

    if (featuredIds.length > 0) {
      data.sort((a, b) => {
        const idxA = featuredIds.indexOf(a.id)
        const idxB = featuredIds.indexOf(b.id)
        if (idxA === -1 && idxB === -1) return 0
        if (idxA === -1) return 1
        if (idxB === -1) return -1
        return idxA - idxB
      })
    }

    if (!data || data.length === 0) {
      const all = await getMemories()
      return { docs: all.docs.slice(0, 3), totalDocs: all.docs.length }
    }

    return { docs: data.slice(0, 3) as Memory[], totalDocs: data.length }
  } catch (error) {
    console.error('[getFeaturedMemories] Error:', error)
    return { docs: fallbackMemoryDocs.slice(0, 3), totalDocs: fallbackMemoryDocs.length }
  }
})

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
