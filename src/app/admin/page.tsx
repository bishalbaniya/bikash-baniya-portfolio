import React from 'react'
import Link from 'next/link'
import {
  Compass,
  Feather,
  Image as ImageIcon,
  BookOpen,
  User,
  ArrowUpRight,
  PlusCircle,
  Download,
  Music,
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
      href: '/admin/poetry',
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
            Welcome back, {profile?.short_name || 'Bikash'}
          </h1>
          <p className="text-sm text-neutral-400">
            A quiet digital memory archive of poems, journey milestones, photographs, and journal reflections.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/api/backup"
            download="bikash-backup.json"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-xs font-medium text-neutral-200 hover:bg-neutral-800 transition-colors shadow-sm"
          >
            <Download className="h-3.5 w-3.5 text-amber-400" />
            <span>Export Archive (JSON)</span>
          </a>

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
              href="/admin/journey"
              className="inline-flex items-center gap-1 rounded-md bg-neutral-800/80 border border-neutral-700/60 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-750 hover:text-white transition-colors"
            >
              <PlusCircle className="h-3 w-3 text-amber-400" /> Add Journey Chapter
            </Link>
            <Link
              href="/admin/poetry"
              className="inline-flex items-center gap-1 rounded-md bg-neutral-800/80 border border-neutral-700/60 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-750 hover:text-white transition-colors"
            >
              <PlusCircle className="h-3 w-3 text-amber-400" /> Add Poem / Translation
            </Link>
            <Link
              href="/admin/memories"
              className="inline-flex items-center gap-1 rounded-md bg-neutral-800/80 border border-neutral-700/60 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-750 hover:text-white transition-colors"
            >
              <PlusCircle className="h-3 w-3 text-amber-400" /> Add Memory Story
            </Link>
            <Link
              href="/admin/notebook"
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

      {/* Profile & Atmosphere Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border border-neutral-800 bg-neutral-900/40 p-6">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-amber-400" />
              <h2 className="text-base font-semibold text-neutral-100">Profile & Biography Snapshot</h2>
            </div>
            <Link
              href="/admin/profile"
              className="text-xs font-medium text-amber-400 hover:underline"
            >
              Edit Profile →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Current Chapter</span>
              <p className="mt-1 text-sm font-medium text-neutral-200">
                {profile?.current_chapter_label || 'South Korea'}
              </p>
              <p className="mt-0.5 text-xs text-neutral-400">
                {profile?.current_chapter_description || 'Continuing undergraduate studies'}
              </p>
            </div>

            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Origin & Present</span>
              <p className="mt-1 text-sm text-neutral-200">{profile?.birth_place || 'Manahari, Nepal'}</p>
              <p className="mt-0.5 text-xs text-neutral-400">Presently in: {profile?.location || 'South Korea'}</p>
            </div>

            <div className="md:col-span-2 pt-2 border-t border-neutral-800/60">
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Short Introduction</span>
              <p className="mt-1 text-xs text-neutral-300 leading-relaxed line-clamp-3">
                {profile?.introduction || 'Personal narrative and poetry archive'}
              </p>
            </div>
          </div>
        </div>

        {/* Ambient Atmosphere Card */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 border-b border-neutral-800 pb-4">
              <Music className="h-5 w-5 text-amber-400" />
              <h2 className="text-base font-semibold text-neutral-100">Atmosphere & Audio</h2>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Ambient Music</span>
                <p className="mt-1 text-xs font-mono text-neutral-300 truncate">
                  {settings?.background_music_url || '/audio/ambient/calm-journal.mp3'}
                </p>
              </div>
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Autoplay & Reset</span>
                <p className="mt-1 text-xs text-neutral-400">
                  Resets to 0:00 on every refresh; smooth 1.5s ducking during poem recitation.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-800">
            <Link
              href="/admin/profile"
              className="text-xs font-medium text-amber-400 hover:underline flex items-center justify-between"
            >
              <span>Manage Profile & Media</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
