import { cache } from 'react'
import { createPublicClient, isSupabaseConfigured } from '../supabase/server'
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
