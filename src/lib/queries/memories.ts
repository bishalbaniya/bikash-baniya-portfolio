import { cache } from 'react'
import { createPublicClient, isSupabaseConfigured } from '../supabase/server'
import type { Memory } from '../types/database'

export const getMemories = cache(async function getMemories(): Promise<{
  docs: Memory[]
  totalDocs: number
}> {
  if (!isSupabaseConfigured()) {
    return { docs: [], totalDocs: 0 }
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('memories')
      .select('id,image,description,location,is_featured,display_order,created_at')
      .order('display_order', { ascending: true })

    if (error) {
      console.error('[getMemories] Error fetching memories:', error.message)
      return { docs: [], totalDocs: 0 }
    }

    return { docs: (data || []) as Memory[], totalDocs: data?.length || 0 }
  } catch (error) {
    console.error('[getMemories] Error fetching memories:', error)
    return { docs: [], totalDocs: 0 }
  }
})
