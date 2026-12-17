import { createServerClient } from '@supabase/ssr'
import { createClient as createSupabaseClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  return Boolean(
    url && key && !url.includes('placeholder') && !key.includes('placeholder') && url.startsWith('http'),
  )
}

/**
 * Creates a public client for read-only public data queries.
 * Does not invoke cookies() so Next.js static generation / ISR works without dynamic server errors.
 */
export function createPublicClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'

  return createSupabaseClient(supabaseUrl, supabaseAnonKey, {
    // Cache only anonymous public reads. Admin writes invalidate the layout and this tag.
    global: {
      fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 300, tags: ['journal'] } }),
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
}

/**
 * Creates an authenticated server client for Server Actions and authenticated route handlers.
 */
export async function createClient() {
  const cookieStore = await cookies()
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        } catch {
          // Can be ignored if called from a Server Component
        }
      },
    },
  })
}

export async function isAdmin() {
  if (!isSupabaseConfigured()) return false
  const client = await createClient()
  const {
    data: { user },
  } = await client.auth.getUser()
  return user?.app_metadata.role === 'admin'
}
