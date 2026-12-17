import { cache } from 'react'
import { createPublicClient, createClient, isSupabaseConfigured } from '../supabase/server'
import type { Poem } from '../types/database'

export const getPoems = cache(async function getPoems(): Promise<{
  docs: Poem[]
  totalDocs: number
}> {
  if (!isSupabaseConfigured()) {
    return { docs: [], totalDocs: 0 }
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('poems')
      .select('*')
      .order('display_order', { ascending: true })

    if (error) {
      console.error('[getPoems] Error fetching poems:', error.message)
      return { docs: [], totalDocs: 0 }
    }

    return { docs: (data || []) as Poem[], totalDocs: data?.length || 0 }
  } catch (error) {
    console.error('[getPoems] Error fetching poems:', error)
    return { docs: [], totalDocs: 0 }
  }
})

export const getFeaturedPoems = cache(async function getFeaturedPoems(): Promise<{
  docs: Poem[]
  totalDocs: number
}> {
  if (!isSupabaseConfigured()) {
    return { docs: [], totalDocs: 0 }
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('poems')
      .select('*')
      .eq('homepage_featured', true)
      .order('display_order', { ascending: true })

    if (error) {
      console.error('[getFeaturedPoems] Error:', error.message)
      return { docs: [], totalDocs: 0 }
    }

    return { docs: (data || []) as Poem[], totalDocs: data?.length || 0 }
  } catch (error) {
    console.error('[getFeaturedPoems] Error:', error)
    return { docs: [], totalDocs: 0 }
  }
})

export const getPoemBySlug = cache(async function getPoemBySlug(slug: string): Promise<Poem | null> {
  if (!isSupabaseConfigured()) {
    return null
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase.from('poems').select('*').eq('slug', slug).maybeSingle()

    if (error || !data) {
      return null
    }

    return data as Poem
  } catch (error) {
    console.error('[getPoemBySlug] Error:', error)
    return null
  }
})

export async function createPoem(
  poem: Partial<Poem>,
): Promise<{ success: boolean; data?: Poem; error?: string }> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from('poems').insert([poem]).select().single()

    if (error) return { success: false, error: error.message }
    return { success: true, data: data as Poem }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Error creating poem',
    }
  }
}

export async function updatePoem(
  id: string,
  poem: Partial<Poem>,
): Promise<{ success: boolean; data?: Poem; error?: string }> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from('poems').update(poem).eq('id', id).select().single()

    if (error) return { success: false, error: error.message }
    return { success: true, data: data as Poem }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Error updating poem',
    }
  }
}

export async function deletePoem(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = await createClient()
    const { error } = await supabase.from('poems').delete().eq('id', id)

    if (error) return { success: false, error: error.message }
    return { success: true }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Error deleting poem',
    }
  }
}
