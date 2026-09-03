import { cache } from 'react'
import { createPublicClient, createClient, isSupabaseConfigured } from '../supabase/server'
import { dummySiteSettings } from '../dummy-content'

export interface SiteSettings {
  id?: number
  siteName?: string
  siteDescription?: string
  site_title?: string
  site_description?: string
  favicon_url?: string | null
  logo_url?: string | null
  background_music_url?: string
  background_music_enabled?: boolean
  default_music_volume?: number
  contact_email?: string
  epilogue_label?: string
  epilogue_quote?: string
  epilogue_author?: string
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

export const getSiteSettings = cache(async function getSiteSettings(): Promise<SiteSettings | null> {
  if (!isSupabaseConfigured()) {
    return null
  }

  try {
    const supabase = createPublicClient()
    const [settingsRes, profileRes] = await Promise.all([
      supabase.from('site_settings').select('*').limit(1).maybeSingle(),
      supabase.from('profile').select('social_links').eq('id', 1).maybeSingle(),
    ])

    const data = settingsRes.data
    if (settingsRes.error || !data) {
      return null
    }

    const meta =
      profileRes.data?.social_links &&
      typeof profileRes.data.social_links === 'object' &&
      !Array.isArray(profileRes.data.social_links)
        ? (profileRes.data.social_links as Record<string, string>)
        : {}

    return {
      ...data,
      siteName: data.site_title || data.siteName,
      siteDescription: data.site_description || data.siteDescription,
      favicon_url: ((data as Record<string, unknown>).favicon_url as string) || meta.favicon_url || meta.logo_url || null,
      logo_url: ((data as Record<string, unknown>).logo_url as string) || meta.logo_url || null,
      epilogue_label: meta.epilogue_label || 'Epilogue',
      epilogue_quote: meta.epilogue_quote || 'Every page turned is a road travelled; every road travelled becomes a verse.',
      epilogue_author: meta.epilogue_author || 'Bikash Baniya',
    } as SiteSettings
  } catch (error) {
    console.error('[getSiteSettings] Error:', error)
    return null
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
