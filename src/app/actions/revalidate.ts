'use server'

import { isAdmin } from '@/lib/supabase/server'
import { revalidatePath, revalidateTag } from 'next/cache'

export async function revalidateWebsite(paths?: string[]) {
  if (!(await isAdmin())) return { success: false, error: 'Unauthorized' }
  try {
    if (paths && paths.length > 0) {
      for (const p of paths) {
        revalidatePath(p)
      }
    }
    // Purge the root layout and its children so all pages reflect fresh data immediately
    revalidateTag('journal', { expire: 0 })
    revalidatePath('/', 'layout')
    return { success: true }
  } catch (error) {
    console.error('Revalidation failed:', error)
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}
