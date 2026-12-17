import { createPublicClient, isSupabaseConfigured } from '../supabase/server'
import { getSiteSettings } from './settings'

export async function getSelections() {
  if (!isSupabaseConfigured()) return { poems: [], memories: [], notes: [] }
  const db = createPublicClient()
  const notebook = () =>
    db.from('notebook').select('id,title,slug,content,language,location,entryDate:date,created_at').limit(3)

  // Bound each collection independently. Undated notes use their creation time
  // and can outrank dated entries in the notebook's chronological list.
  const [settings, poetry, photos, dated, undated] = await Promise.all([
    getSiteSettings(),
    db
      .from('poems')
      .select('id,title,slug,language,full_poem,first_line,written_location,written_at')
      .order('homepage_featured', { ascending: false, nullsFirst: false })
      .order('display_order')
      .limit(3),
    db
      .from('memories')
      .select('id,image,description,location,is_featured,created_at')
      .order('is_featured', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false })
      .limit(3),
    notebook().not('date', 'is', null).neq('date', '').order('date', { ascending: false }),
    notebook().or('date.is.null,date.eq.""').order('created_at', { ascending: false }),
  ])
  for (const result of [poetry, photos, dated, undated]) {
    if (result.error) console.error('Homepage selection unavailable', result.error.message)
  }
  const order = settings?.featured_memory_ids ?? []
  const rank = (id: string) => (order.includes(id) ? order.indexOf(id) : Infinity)
  const memories = (photos.data ?? []).sort(
    (a, b) => Number(b.is_featured) - Number(a.is_featured) || rank(a.id) - rank(b.id),
  )
  const notes = [...(dated.data ?? []), ...(undated.data ?? [])]
    .sort((a, b) => (b.entryDate || b.created_at || '').localeCompare(a.entryDate || a.created_at || ''))
    .slice(0, 3)
  return { poems: poetry.data ?? [], memories, notes }
}
