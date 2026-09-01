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
} from 'lucide-react'
import { getProfile } from '@/lib/queries/profile'
import { getJourneyEntries } from '@/lib/queries/journey'
import { getPoems } from '@/lib/queries/poems'
import { getMemories } from '@/lib/queries/memories'
import { getNotebookEntries } from '@/lib/queries/notebook'

export const dynamic = 'force-dynamic'

export default async function AdminDashboardPage() {
  const [profile, journey, poems, memories, notebook] = await Promise.all([
    getProfile(),
    getJourneyEntries(),
    getPoems(),
    getMemories(),
    getNotebookEntries(),
  ])

  const stats = [
    {
      name: 'Journey Milestones',
      count: journey.totalDocs,
      href: '/admin/journey',
      icon: Compass,
      description: 'Key life chapters from Manahari to South Korea',
    },
    {
      name: 'Poems & Ghazals',
      count: poems.totalDocs,
      href: '/admin/poetry',
      icon: Feather,
      description: 'Poetry written in Nepali, English & mixed',
    },
    {
      name: 'Memories / Gallery',
      count: memories.totalDocs,
      href: '/admin/memories',
      icon: ImageIcon,
      description: 'Visual fragments, people, places, and ordinary days',
    },
    {
      name: 'Notebook Observations',
      count: notebook.totalDocs,
      href: '/admin/notebook',
      icon: BookOpen,
      description: 'Brief thoughts and essays recorded along the way',
    },
  ]

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight text-neutral-100">
            Welcome back, {profile?.short_name || 'Bikash'}
          </h1>
          <p className="text-sm text-neutral-400">
            Manage your digital book chapters, poems, photographs, and memories.
          </p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-medium text-neutral-200 hover:bg-neutral-800 transition-colors"
        >
          <span>Live Site Preview</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Link
              key={stat.name}
              href={stat.href}
              className="group relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 transition-all hover:border-neutral-700 hover:bg-neutral-900/80"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-lg bg-neutral-800 p-2.5 text-amber-400 group-hover:text-amber-300">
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

      {/* Current Chapter Profile Snapshot */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-6">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-amber-400" />
            <h2 className="text-base font-semibold text-neutral-100">Profile & Current Chapter</h2>
          </div>
          <Link
            href="/admin/profile"
            className="text-xs font-medium text-amber-400 hover:underline"
          >
            Edit Profile →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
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
            <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Origin & Location</span>
            <p className="mt-1 text-sm text-neutral-200">{profile?.birth_place || 'Manahari, Nepal'}</p>
            <p className="mt-0.5 text-xs text-neutral-400">Presently in: {profile?.location || 'South Korea'}</p>
          </div>

          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">Quick Links</span>
            <div className="mt-2 flex flex-wrap gap-2">
              <Link
                href="/admin/journey"
                className="inline-flex items-center gap-1 rounded bg-neutral-800 px-2.5 py-1 text-xs text-neutral-300 hover:bg-neutral-700"
              >
                <PlusCircle className="h-3 w-3" /> Add Milestone
              </Link>
              <Link
                href="/admin/poetry"
                className="inline-flex items-center gap-1 rounded bg-neutral-800 px-2.5 py-1 text-xs text-neutral-300 hover:bg-neutral-700"
              >
                <PlusCircle className="h-3 w-3" /> New Poem
              </Link>
              <Link
                href="/admin/memories"
                className="inline-flex items-center gap-1 rounded bg-neutral-800 px-2.5 py-1 text-xs text-neutral-300 hover:bg-neutral-700"
              >
                <PlusCircle className="h-3 w-3" /> Upload Memory
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
