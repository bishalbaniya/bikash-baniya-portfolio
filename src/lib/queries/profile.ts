import { cache } from 'react'
import { createPublicClient, createClient, isSupabaseConfigured } from '../supabase/server'
import type { Profile } from '../types/database'
import { dummyProfile } from '../dummy-content'

export const getProfile = cache(async function getProfile(): Promise<Profile | null> {
  if (!isSupabaseConfigured()) {
    return dummyProfile as unknown as Profile
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('profile')
      .select('*')
      .eq('id', 1)
      .maybeSingle()

    if (error || !data) {
      return dummyProfile as unknown as Profile
    }

    return data as Profile
  } catch (error) {
    console.error('[getProfile] Error fetching profile:', error)
    return dummyProfile as unknown as Profile
  }
})

export async function updateProfile(profileData: Partial<Profile>): Promise<{ success: boolean; data?: Profile; error?: string }> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('profile')
      .upsert({ id: 1, ...profileData, updated_at: new Date().toISOString() })
      .select()
      .single()

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true, data: data as Profile }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to update profile'
    return { success: false, error: message }
  }
}
