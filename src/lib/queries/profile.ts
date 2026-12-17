import { cache } from 'react'
import { createPublicClient, isSupabaseConfigured } from '../supabase/server'
import type { Profile } from '../types/database'

export const getProfile = cache(async function getProfile(): Promise<Profile | null> {
  if (!isSupabaseConfigured()) {
    return null
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('profile')
      .select('*')
      .eq('id', 1)
      .maybeSingle()

    if (error || !data) {
      return null
    }

    return data as Profile
  } catch (error) {
    console.error('[getProfile] Error fetching profile:', error)
    return null
  }
})
