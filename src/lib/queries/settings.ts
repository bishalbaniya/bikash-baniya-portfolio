import { cache } from 'react'
import { createPublicClient, createClient, isSupabaseConfigured } from '../supabase/server'
import { dummySiteSettings } from '../dummy-content'

export interface SiteSettings {
  id?: number
  siteName?: string
  siteDescription?: string
  site_title?: string
  site_description?: string
  background_music_url?: string
  default_music_volume?: number
  contact_email?: string
  defaultSocialImage?: string | null
  featureFlags?: {
    customCursor?: boolean
  }
  seoDefaults?: {
    metaTitle?: string
    metaDescription?: string
    socialImage?: string | null
  }
}

const fallbackSettings: SiteSettings = {
  ...dummySiteSettings,
  site_title: 'Bikash Baniya · Digital Journey & Personal Archive',
  site_description: 'A quiet digital memory archive, poetry collection, and personal journey of Bikash Baniya.',
  background_music_url: '/audio/ambient/calm-journal.mp3',
  default_music_volume: 0.25,
  contact_email: 'bikashbaniya.kr@gmail.com',
}

export const getSiteSettings = cache(async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSupabaseConfigured()) {
    return fallbackSettings
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .limit(1)
      .maybeSingle()

    if (error || !data) {
      return fallbackSettings
    }

    return {
      ...fallbackSettings,
      ...data,
      siteName: data.site_title || data.siteName || fallbackSettings.siteName,
      siteDescription: data.site_description || data.siteDescription || fallbackSettings.siteDescription,
    } as SiteSettings
  } catch (error) {
    console.error('[getSiteSettings] Error:', error)
    return fallbackSettings
  }
})

export async function updateSiteSettings(settings: Partial<SiteSettings>): Promise<{ success: boolean; data?: SiteSettings; error?: string }> {
  try {
    const supabase = await createClient()
    const { data: existing } = await supabase.from('site_settings').select('id').limit(1).maybeSingle()

    let res
    if (existing?.id) {
      res = await supabase
        .from('site_settings')
        .update(settings)
        .eq('id', existing.id)
        .select()
        .single()
    } else {
      res = await supabase
        .from('site_settings')
        .insert([settings])
        .select()
        .single()
    }

    if (res.error) return { success: false, error: res.error.message }
    return { success: true, data: res.data as SiteSettings }
  } catch (err: unknown) {
    return { success: false, error: err instanceof Error ? err.message : 'Error saving settings' }
  }
}
