import { NextResponse } from 'next/server'
import { createPublicClient, isSupabaseConfigured } from '@/lib/supabase/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const DEFAULT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <rect width="32" height="32" fill="#F5F2EA"/>
  <text x="16" y="22" text-anchor="middle" font-family="serif" font-size="20" fill="#111827">बि</text>
</svg>`

export async function GET() {
  try {
    if (isSupabaseConfigured()) {
      const supabase = createPublicClient()
      const [profileRes, settingsRes] = await Promise.all([
        supabase.from('profile').select('social_links').eq('id', 1).maybeSingle(),
        supabase.from('site_settings').select('*').limit(1).maybeSingle(),
      ])

      const meta =
        profileRes.data?.social_links &&
        typeof profileRes.data.social_links === 'object' &&
        !Array.isArray(profileRes.data.social_links)
          ? (profileRes.data.social_links as Record<string, string>)
          : {}

      const customFaviconUrl =
        (settingsRes.data as Record<string, string> | null)?.favicon_url ||
        meta.favicon_url ||
        meta.logo_url

      if (customFaviconUrl) {
        try {
          const imageRes = await fetch(customFaviconUrl)
          if (imageRes.ok) {
            const contentType = imageRes.headers.get('content-type') || 'image/webp'
            const buffer = await imageRes.arrayBuffer()
            return new NextResponse(buffer, {
              headers: {
                'Content-Type': contentType,
                'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
              },
            })
          }
        } catch (fetchErr) {
          console.warn('Could not fetch custom favicon image, falling back to default svg:', fetchErr)
        }
      }
    }
  } catch (error) {
    console.error('Failed to load custom favicon:', error)
  }

  return new NextResponse(DEFAULT_SVG, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
