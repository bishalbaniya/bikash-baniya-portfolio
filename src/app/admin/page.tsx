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

      {/* Life Chapters & Journey Milestones */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-amber-400 shrink-0" />
            <div>
              <h2 className="text-base font-semibold text-neutral-100">Journey Milestones &amp; Chapters</h2>
              <p className="text-xs text-neutral-400">Chronological life milestones from Nepal to South Korea.</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/journey?new=true"
              className="inline-flex items-center gap-1 text-xs text-amber-400 hover:underline"
            >
              + Add Milestone
            </Link>
            <span className="text-neutral-600">·</span>
            <Link
              href="/admin/journey"
              className="text-xs font-medium text-amber-400 hover:underline"
            >
              Manage All ({journey.totalDocs}) →
            </Link>
          </div>
        </div>

        {journey.docs.length === 0 ? (
          <p className="text-xs text-neutral-500 py-4 text-center">No journey milestones created yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {journey.docs.map((milestone, idx) => {
              const connCount =
                (milestone.related_poems?.length ?? 0) +
                (milestone.related_memories?.length ?? 0) +
                (milestone.related_notebook?.length ?? 0)

              return (
                <div
                  key={milestone.id}
                  className="group rounded-lg border border-neutral-800 bg-neutral-900/70 p-3.5 hover:border-neutral-700 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 text-xs mb-1.5">
                      <span className="font-mono text-[11px] text-amber-400 font-medium">
                        {String(idx + 1).padStart(2, '0')}. {milestone.chapter ? `Ch. ${milestone.chapter}` : 'Milestone'}
                      </span>
                      {milestone.year && (
                        <span className="rounded bg-neutral-800 px-1.5 py-0.5 text-[10px] text-neutral-400 font-mono">
                          {milestone.year}
                        </span>
                      )}
                    </div>
                    <h3 className="font-medium text-sm text-neutral-100 line-clamp-1 group-hover:text-amber-300 transition-colors">
                      {milestone.title}
                    </h3>
                    {milestone.location && (
                      <p className="text-xs text-neutral-400 mt-1 line-clamp-1">📍 {milestone.location}</p>
                    )}
                  </div>

                  <div className="mt-3 pt-2 border-t border-neutral-800/60 flex items-center justify-between text-[11px] text-neutral-500">
                    <span>{connCount > 0 ? `${connCount} linked items` : 'Standalone'}</span>
                    <Link
                      href="/admin/journey"
                      className="text-amber-400/80 hover:text-amber-300 transition-colors"
                    >
                      Edit →
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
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
                {profile?.current_chapter_label || 'Not set'}
              </p>
              <p className="mt-0.5 text-xs text-neutral-400">
                {profile?.current_chapter_description || 'No description available'}
              </p>
            </div>

            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Origin & Present</span>
              <p className="mt-1 text-sm text-neutral-200">{profile?.birth_place || 'Not set'}</p>
              <p className="mt-0.5 text-xs text-neutral-400">Presently in: {profile?.location || 'Not set'}</p>
            </div>

            <div className="md:col-span-2 pt-2 border-t border-neutral-800/60">
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Short Introduction</span>
              <p className="mt-1 text-xs text-neutral-300 leading-relaxed line-clamp-3">
                {profile?.introduction || 'No introduction provided.'}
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
                  {settings?.background_music_url || 'No audio set'}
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
              href="/admin/settings"
              className="text-xs font-medium text-amber-400 hover:underline flex items-center justify-between"
            >
              <span>Manage Atmosphere &amp; Settings</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
