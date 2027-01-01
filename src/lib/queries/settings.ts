import { cache } from 'react'
import { createPublicClient, isSupabaseConfigured } from '../supabase/server'

export interface SiteSettings {
  id?: number
  featured_memory_ids?: string[]
  siteName?: string
  siteDescription?: string
  site_title?: string
  site_description?: string
  favicon_url?: string | null
  logo_url?: string | null
  background_music_url?: string
  background_music_enabled?: boolean
  default_music_volume?: number
  poetry_music_volume?: number
  narration_volume?: number
  contact_email?: string
  defaultSocialImage?: string | null
  seoDefaults?: {
    metaTitle?: string
    metaDescription?: string
    socialImage?: string | null
  }
}

export const getSiteSettings = cache(async function getSiteSettings(): Promise<SiteSettings | null> {
  if (!isSupabaseConfigured()) {
    return null
  }

  try {
    const supabase = createPublicClient()
    const { data, error } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle()
    if (error || !data) {
      return null
    }

    return {
      ...data,
      seoDefaults: data.seo_defaults,
      siteName: data.site_title || data.siteName,
      siteDescription: data.site_description || data.siteDescription,
    } as SiteSettings
  } catch (error) {
    console.error('[getSiteSettings] Error:', error)
    return null
  }
})
