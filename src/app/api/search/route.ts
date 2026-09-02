import { NextRequest, NextResponse } from 'next/server'
import { createPublicClient, isSupabaseConfigured } from '@/lib/supabase/server'
import { dummyPoems, dummyGalleryItems, dummyJourneyEntries, dummyNotebookEntries } from '@/lib/dummy-content'

type SearchResult = {
  id: string
  title: string
  excerpt?: string
  url: string
  type: 'poem' | 'memory' | 'journey' | 'notebook'
  meta?: string
}

function sanitize(q: string): string {
  return q.replace(/[%_\\]/g, '\\$&').trim().slice(0, 100)
}

function searchFallback(q: string): {
  poems: SearchResult[]
  memories: SearchResult[]
  journey: SearchResult[]
  notebook: SearchResult[]
} {
  const lower = q.toLowerCase()

  const poems: SearchResult[] = dummyPoems
    .filter((p) =>
      p.title.toLowerCase().includes(lower) ||
      (p.excerpt ?? '').toLowerCase().includes(lower)
    )
    .slice(0, 5)
    .map((p) => ({
      id: String(p.id),
      title: p.title,
      excerpt: p.excerpt ?? undefined,
      url: `/poetry/${p.slug}`,
      type: 'poem' as const,
      meta: p.language,
    }))

  const memories: SearchResult[] = dummyGalleryItems
    .filter((m) =>
      (m.title ?? '').toLowerCase().includes(lower) ||
      (m.caption ?? '').toLowerCase().includes(lower) ||
      m.category.toLowerCase().includes(lower)
    )
    .slice(0, 5)
    .map((m) => ({
      id: String(m.id),
      title: m.title ?? m.category,
      excerpt: m.caption ?? undefined,
      url: `/memories/${m.id}`,
      type: 'memory' as const,
      meta: m.location,
    }))

  const journey: SearchResult[] = dummyJourneyEntries
    .filter((e) =>
      e.title.toLowerCase().includes(lower) ||
      (e.summary ?? '').toLowerCase().includes(lower) ||
      (e.location ?? '').toLowerCase().includes(lower)
    )
    .slice(0, 5)
    .map((e) => ({
      id: String(e.id),
      title: e.title,
      excerpt: e.summary ?? undefined,
      url: `/journey#${e.slug}`,
      type: 'journey' as const,
      meta: e.location,
    }))

  const notebook: SearchResult[] = dummyNotebookEntries
    .filter((n) =>
      (n.title ?? '').toLowerCase().includes(lower) ||
      n.content.toLowerCase().includes(lower)
    )
    .slice(0, 5)
    .map((n) => ({
      id: String(n.id),
      title: n.title ?? 'Untitled',
      excerpt: n.content.slice(0, 120),
      url: `/notebook/${n.slug}`,
      type: 'notebook' as const,
    }))

  return { poems, memories, journey, notebook }
}

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim()

  if (!q || q.length < 2) {
    return NextResponse.json({ poems: [], memories: [], journey: [], notebook: [] })
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(searchFallback(q))
  }

  const safe = `%${sanitize(q)}%`
  const supabase = createPublicClient()

  try {
    const [poemsRes, memoriesRes, journeyRes, notebookRes] = await Promise.allSettled([
      supabase
        .from('poems')
        .select('id, title, slug, first_line, language')
        .or(`title.ilike.${safe},first_line.ilike.${safe}`)
        .limit(5),
      supabase
        .from('memories')
        .select('id, title, description, category, location')
        .or(`title.ilike.${safe},description.ilike.${safe},category.ilike.${safe}`)
        .limit(5),
      supabase
        .from('journey')
        .select('id, title, slug, short_story, location')
        .or(`title.ilike.${safe},short_story.ilike.${safe},location.ilike.${safe}`)
        .limit(5),
      supabase
        .from('notebook')
        .select('id, title, slug, content')
        .or(`title.ilike.${safe},content.ilike.${safe}`)
        .limit(5),
    ])

    const poems: SearchResult[] =
      poemsRes.status === 'fulfilled' && poemsRes.value.data
        ? poemsRes.value.data.map((p) => ({
            id: p.id,
            title: p.title,
            excerpt: p.first_line ?? undefined,
            url: `/poetry/${p.slug}`,
            type: 'poem' as const,
            meta: p.language,
          }))
        : []

    const memories: SearchResult[] =
      memoriesRes.status === 'fulfilled' && memoriesRes.value.data
        ? memoriesRes.value.data.map((m) => ({
            id: m.id,
            title: m.title ?? m.category,
            excerpt: m.description ?? undefined,
            url: `/memories/${m.id}`,
            type: 'memory' as const,
            meta: m.location ?? undefined,
          }))
        : []

    const journey: SearchResult[] =
      journeyRes.status === 'fulfilled' && journeyRes.value.data
        ? journeyRes.value.data.map((e) => ({
            id: e.id,
            title: e.title,
            excerpt: e.short_story ?? undefined,
            url: `/journey#${e.slug}`,
            type: 'journey' as const,
            meta: e.location ?? undefined,
          }))
        : []

    const notebook: SearchResult[] =
      notebookRes.status === 'fulfilled' && notebookRes.value.data
        ? notebookRes.value.data.map((n) => ({
            id: n.id,
            title: n.title,
            excerpt: n.content?.slice(0, 120),
            url: `/notebook/${n.slug}`,
            type: 'notebook' as const,
          }))
        : []

    return NextResponse.json({ poems, memories, journey, notebook })
  } catch {
    return NextResponse.json(searchFallback(q))
  }
}
