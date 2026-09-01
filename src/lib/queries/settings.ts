import { dummySiteSettings } from '../dummy-content'

export interface SiteSettings {
  id?: number
  siteName?: string
  siteDescription?: string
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

export async function getSiteSettings(): Promise<SiteSettings> {
  return dummySiteSettings as SiteSettings
}
