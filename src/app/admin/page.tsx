import React from 'react'
import Link from 'next/link'
import {
  Compass,
  Feather,
  Image as ImageIcon,
  BookOpen,
  ArrowUpRight,
  PlusCircle,
  Headphones,
  Sliders,
} from 'lucide-react'
import { getProfile } from '@/lib/queries/profile'
import { getJourneyEntries } from '@/lib/queries/journey'
import { getPoems } from '@/lib/queries/poems'
import { getMemories } from '@/lib/queries/memories'
import { getNotebookEntries } from '@/lib/queries/notebook'
import { getSiteSettings } from '@/lib/queries/settings'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
  const [profile, journey, poems, memories, notebook, settings] = await Promise.all([
    getProfile(),
    getJourneyEntries(),
    getPoems(),
    getMemories(),
    getNotebookEntries(),
    getSiteSettings(),
  ])

  // Count total media images across all records
  let imageCount = 0
  if (profile?.profile_image) imageCount++
  if (profile?.secondary_image) imageCount++
  journey.docs.forEach((j) => {
    if (j.cover_image) imageCount++
    if (Array.isArray(j.gallery_images)) imageCount += j.gallery_images.length
  })
  poems.docs.forEach((p) => {
    if (p.cover_image) imageCount++
  })
  memories.docs.forEach((m) => {
    if (m.image) imageCount++
  })
  notebook.docs.forEach((n) => {
    if (n.cover_image) imageCount++
  })

  // Count total voice/music audios
  let audioCount = 0
  if (settings?.background_music_url) audioCount++
  poems.docs.forEach((p) => {
    if (p.audio_url) audioCount++
    if (p.translations && typeof p.translations === 'object') {
      Object.values(p.translations as Record<string, { audio_url?: string }>).forEach((tr) => {
        if (tr?.audio_url) audioCount++
      })
    }
  })

  const stats = [
    {
      name: 'Journey Chapters',
      count: journey.totalDocs,
      href: '/admin/journey',
      icon: Compass,
      description: 'Key life chapters from Manahari to South Korea',
    },
    {
      name: 'Poems & Translations',
      count: poems.totalDocs,
      href: '/admin/poetry',
      icon: Feather,
      description: 'Poetry in Nepali, English & multilingual voice recitations',
    },
    {
      name: 'Memories / Archive',
      count: memories.totalDocs,
      href: '/admin/memories',
      icon: ImageIcon,
      description: 'Physical photograph fragments, people, places, and reflections',
    },
    {
      name: 'Notebook Entries',
      count: notebook.totalDocs,
      href: '/admin/notebook',
      icon: BookOpen,
      description: 'Personal observations, thoughts, and essays',
    },
    {
      name: 'Curated Photographs',
      count: imageCount,
      href: '/admin/memories',
      icon: ImageIcon,
      description: 'Total images preserved across chapters and albums',
    },
    {
      name: 'Voice & Ambient Audio',
      count: audioCount,
      href: '/admin/settings',
      icon: Headphones,
      description: 'Background ambience soundscapes & spoken voice recitations',
    },
  ]

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs uppercase tracking-wider text-neutral-400 font-mono">Digital Archive Studio</span>
          </div>
          <h1 className="mt-1 font-display text-3xl font-medium tracking-tight text-neutral-100">
            Welcome back, {profile?.short_name || 'Admin'}
          </h1>
          <p className="text-sm text-neutral-400">
            A quiet digital memory archive of poems, journey milestones, photographs, and journal reflections.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-amber-500/10 border-amber-500/20 px-3.5 py-2 text-xs font-medium text-amber-300 hover:bg-amber-500/20 transition-colors"
          >
            <span>Live Site</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Quick Action Studio Bar */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/30 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
            <Sliders className="h-3.5 w-3.5 text-amber-400" /> Quick Creation Actions
          </span>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/journey?new=true"
              className="inline-flex items-center gap-1 rounded-md bg-neutral-800/80 border border-neutral-700/60 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-750 hover:text-white transition-colors"
            >
              <PlusCircle className="h-3 w-3 text-amber-400" /> Add Journey Chapter
            </Link>
            <Link
              href="/admin/poetry?new=true"
              className="inline-flex items-center gap-1 rounded-md bg-neutral-800/80 border border-neutral-700/60 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-750 hover:text-white transition-colors"
            >
              <PlusCircle className="h-3 w-3 text-amber-400" /> Add Poem / Translation
            </Link>
            <Link
              href="/admin/memories?new=true"
              className="inline-flex items-center gap-1 rounded-md bg-neutral-800/80 border border-neutral-700/60 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-750 hover:text-white transition-colors"
            >
              <PlusCircle className="h-3 w-3 text-amber-400" /> Add Memory Story
            </Link>
            <Link
              href="/admin/notebook?new=true"
              className="inline-flex items-center gap-1 rounded-md bg-neutral-800/80 border border-neutral-700/60 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-750 hover:text-white transition-colors"
            >
              <PlusCircle className="h-3 w-3 text-amber-400" /> Add Notebook Entry
            </Link>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.name}
              href={stat.href}
              className="group relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/40 p-6 transition-all hover:border-neutral-700 hover:bg-neutral-900/80"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-neutral-800/90 border border-neutral-750 p-2.5 text-amber-400 group-hover:text-amber-300 transition-colors">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-3xl font-semibold tracking-tight text-neutral-100">
                  {stat.count}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-neutral-200 group-hover:text-amber-400 transition-colors">
                {stat.name}
              </h3>
              <p className="mt-1 text-xs text-neutral-400 line-clamp-2">
                {stat.description}
              </p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

