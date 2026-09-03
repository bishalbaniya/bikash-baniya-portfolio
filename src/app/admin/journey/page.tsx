'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { revalidateWebsite } from '@/app/actions/revalidate'
import { ImageUploader } from '@/components/admin/ImageUploader'
import {
  Plus,
  Edit2,
  Trash2,
  Loader2,
  Check,
  AlertCircle,
  X,
  Compass,
  Feather,
  Camera,
  BookOpen,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import type { JourneyEntry, Poem, Memory, NotebookEntry } from '@/lib/types/database'

// ─── Multi-select pill picker ────────────────────────────────────────────────
interface PickerItem { id: string; label: string }
interface RelatedPickerProps {
  label: string
  icon: React.ReactNode
  items: PickerItem[]
  selected: string[]
  onChange: (ids: string[]) => void
}

function RelatedPicker({ label, icon, items, selected, onChange }: RelatedPickerProps) {
  const [open, setOpen] = useState(false)
  const toggle = (id: string) => {
    onChange(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id])
  }
  const selectedLabels = selected.map((id) => items.find((i) => i.id === id)?.label ?? id)

  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center gap-1.5">
        {icon} {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-left text-neutral-300 hover:border-amber-500/50 transition-colors"
      >
        <span className="truncate">
          {selected.length === 0 ? (
            <span className="text-neutral-500">None selected</span>
          ) : (
            selectedLabels.join(', ')
          )}
        </span>
        {open ? <ChevronUp className="h-3.5 w-3.5 shrink-0" /> : <ChevronDown className="h-3.5 w-3.5 shrink-0" />}
      </button>
      {open && (
        <div className="mt-1 max-h-48 overflow-y-auto rounded-lg border border-neutral-700 bg-neutral-900 shadow-lg">
          {items.length === 0 ? (
            <p className="px-3.5 py-3 text-xs text-neutral-500">No items found in database</p>
          ) : (
            items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggle(item.id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-left hover:bg-neutral-800 transition-colors ${
                  selected.includes(item.id) ? 'text-amber-300' : 'text-neutral-300'
                }`}
              >
                <span
                  className={`h-3.5 w-3.5 rounded-sm border shrink-0 flex items-center justify-center ${
                    selected.includes(item.id)
                      ? 'border-amber-500 bg-amber-500'
                      : 'border-neutral-600'
                  }`}
                >
                  {selected.includes(item.id) && <Check className="h-2.5 w-2.5 text-neutral-950" />}
                </span>
                {item.label}
              </button>
            ))
          )}
        </div>
      )}
      {selected.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {selected.map((id) => {
            const item = items.find((i) => i.id === id)
            return item ? (
              <span
                key={id}
                className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 text-xs text-amber-300"
              >
                {item.label}
                <button
                  type="button"
                  onClick={() => toggle(id)}
                  className="ml-0.5 hover:text-amber-100"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ) : null
          })}
        </div>
      )}
    </div>
  )
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function AdminJourneyPage() {
  const [entries, setEntries] = useState<JourneyEntry[]>([])
  const [poems, setPoems] = useState<Poem[]>([])
  const [memories, setMemories] = useState<Memory[]>([])
  const [notebook, setNotebook] = useState<NotebookEntry[]>([])
  const [featuredPoemId, setFeaturedPoemId] = useState<string | null>(null)
  const [savingFeaturedPoem, setSavingFeaturedPoem] = useState(false)
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState<Partial<JourneyEntry> | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const supabase = createClient()

  const loadEntries = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('journey')
        .select('*')
        .order('display_order', { ascending: true })
      if (data) setEntries(data)
      if (error) console.error('Journey load error:', error.message)
    } catch (err) {
      console.error('Failed to load journey entries:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    let ignore = false
    async function fetchAll() {
      const [journeyRes, poemsRes, memoriesRes, notebookRes, profileRes] = await Promise.all([
        supabase.from('journey').select('*').order('display_order', { ascending: true }),
        supabase.from('poems').select('id,title,slug,language,written_location,first_line').order('display_order', { ascending: true }),
        supabase.from('memories').select('id,title,location').order('display_order', { ascending: true }),
        supabase.from('notebook').select('id,title,slug').order('is_featured', { ascending: false }),
        supabase.from('profile').select('social_links').eq('id', 1).maybeSingle(),
      ])
      if (!ignore) {
        if (journeyRes.data) setEntries(journeyRes.data)
        if (poemsRes.data) setPoems(poemsRes.data as Poem[])
        if (memoriesRes.data) setMemories(memoriesRes.data as unknown as Memory[])
        if (notebookRes.data) setNotebook(notebookRes.data as NotebookEntry[])
        if (profileRes.data?.social_links && typeof profileRes.data.social_links === 'object' && !Array.isArray(profileRes.data.social_links)) {
          const meta = profileRes.data.social_links as Record<string, string>
          if (meta.journey_featured_poem_id) setFeaturedPoemId(meta.journey_featured_poem_id)
        }
        setLoading(false)
      }
    }
    fetchAll()
    return () => { ignore = true }
  }, [supabase])

  const handleSetFeaturedPoem = async (poemId: string) => {
    setSavingFeaturedPoem(true)
    try {
      const { data: profile } = await supabase.from('profile').select('social_links').eq('id', 1).maybeSingle()
      const currentMeta = (profile?.social_links && typeof profile.social_links === 'object' && !Array.isArray(profile.social_links))
        ? (profile.social_links as Record<string, unknown>)
        : {}
      const { error } = await supabase.from('profile').update({
        social_links: {
          ...currentMeta,
          journey_featured_poem_id: poemId || null,
        },
      }).eq('id', 1)
      if (error) throw error
      await revalidateWebsite(['/', '/journey'])
      setFeaturedPoemId(poemId || null)
      setMessage({ type: 'success', text: 'Journey featured poem updated successfully!' })
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Failed to update featured poem' })
    } finally {
      setSavingFeaturedPoem(false)
    }
  }

  const handleOpenAdd = () => {
    const nextOrder = entries.length > 0 ? Math.max(...entries.map(e => e.display_order || 0)) + 1 : 1
    setEditingEntry({
      chapter: '',
      title: '',
      slug: '',
      year: '',
      short_story: '',
      full_story: '',
      location: '',
      institution: '',
      academic_result_label: '',
      academic_result_value: '',
      cover_image: '',
      related_memories: [],
      related_poems: [],
      related_notebook: [],
      display_order: nextOrder,
      is_featured: true,
    })
    setModalOpen(true)
  }

  // Auto-open create modal if navigated with ?new=true
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      if (params.get('new') === 'true' || params.get('create') === 'true') {
        handleOpenAdd()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleOpenEdit = (entry: JourneyEntry) => {
    setEditingEntry(entry)
    setModalOpen(true)
  }

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return
    try {
      const { error } = await supabase.from('journey').delete().eq('id', id)
      if (error) throw error

      // Automatically re-sequence remaining entries to prevent gaps
      const remaining = entries
        .filter((e) => e.id !== id)
        .sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
      
      for (let i = 0; i < remaining.length; i++) {
        await supabase
          .from('journey')
          .update({ display_order: i + 1 })
          .eq('id', remaining[i].id)
      }

      await revalidateWebsite(['/', '/journey'])
      setMessage({ type: 'success', text: `Deleted "${title}"` })
      loadEntries()
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Delete failed' })
    }
  }

  const handleMoveOrder = async (entry: JourneyEntry, direction: 'up' | 'down') => {
    const idx = entries.findIndex((e) => e.id === entry.id)
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1
    if (swapIdx < 0 || swapIdx >= entries.length) return

    const swapEntry = entries[swapIdx]
    try {
      await Promise.all([
        supabase
          .from('journey')
          .update({ display_order: swapEntry.display_order })
          .eq('id', entry.id),
        supabase
          .from('journey')
          .update({ display_order: entry.display_order })
          .eq('id', swapEntry.id),
      ])
      await revalidateWebsite(['/', '/journey'])
      loadEntries()
    } catch (err) {
      console.error('Reorder error:', err)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingEntry) return
    setSaving(true)

    const slug =
      editingEntry.slug ||
      editingEntry.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') ||
      'milestone'

    try {
      const payload = {
        ...editingEntry,
        slug,
        related_memories: editingEntry.related_memories ?? [],
        related_poems: editingEntry.related_poems ?? [],
        related_notebook: editingEntry.related_notebook ?? [],
        updated_at: new Date().toISOString(),
      }

      let error
      if (editingEntry.id) {
        const res = await supabase.from('journey').update(payload).eq('id', editingEntry.id)
        error = res.error
      } else {
        const res = await supabase.from('journey').insert([payload])
        error = res.error
      }

      if (error) throw error

      await revalidateWebsite(['/', '/journey'])
      setMessage({ type: 'success', text: 'Journey milestone saved!' })
      setModalOpen(false)
      setEditingEntry(null)
      loadEntries()
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      console.error('Save error:', err)
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Failed to save milestone' })
    } finally {
      setSaving(false)
    }
  }

  const poemItems: PickerItem[] = poems.map((p) => ({ id: p.id, label: p.title }))
  const memoryItems: PickerItem[] = memories.map((m) => ({
    id: m.id,
    label: m.title || m.location || `Memory #${m.id.slice(0, 6)}`,
  }))
  const notebookItems: PickerItem[] = notebook.map((n) => ({ id: n.id, label: n.title }))

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight text-neutral-100 flex items-center gap-3">
            <Compass className="h-7 w-7 text-amber-400" />
            Journey Milestones
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Manage the chapters and milestones of your life journey.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-medium text-neutral-950 hover:bg-amber-400 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Milestone</span>
        </button>
      </div>

      {message && (
        <div
          className={`flex items-center gap-2 rounded-lg p-4 text-sm ${
            message.type === 'success'
              ? 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-300'
              : 'border border-red-500/20 bg-red-500/10 text-red-300'
          }`}
        >
          {message.type === 'success' ? (
            <Check className="h-4 w-4 text-emerald-400" />
          ) : (
            <AlertCircle className="h-4 w-4 text-red-400" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Words Along the Way — Featured Interlude Poem */}
      <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2.5">
            <Feather className="h-5 w-5 text-amber-400 shrink-0" />
            <div>
              <h2 className="text-base font-semibold text-neutral-100">Words Along the Way (Poetry Interlude)</h2>
              <p className="text-xs text-neutral-400">Featured verse displayed as the poetic interlude on the Journey page.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <select
              value={featuredPoemId || ''}
              onChange={(e) => handleSetFeaturedPoem(e.target.value)}
              disabled={savingFeaturedPoem}
              className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-xs text-neutral-200 focus:border-amber-500 focus:outline-none cursor-pointer max-w-[240px] truncate"
            >
              <option value="">Select a poem from collection...</option>
              {poems.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.language?.toUpperCase() || 'EN'})
                </option>
              ))}
            </select>
            {savingFeaturedPoem && <Loader2 className="h-4 w-4 animate-spin text-amber-400" />}
          </div>
        </div>

        {/* Active featured poem preview */}
        {(() => {
          const currentFeaturedPoem = poems.find((p) => p.id === featuredPoemId)
          if (currentFeaturedPoem) {
            return (
              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-amber-400 tracking-wider uppercase">Active Journey Verse</span>
                    <span className="rounded bg-neutral-800 px-1.5 py-0.5 text-[10px] text-neutral-400 uppercase font-mono">
                      {currentFeaturedPoem.language || 'en'}
                    </span>
                  </div>
                  <p className="font-display text-lg text-neutral-100 font-medium truncate">{currentFeaturedPoem.title}</p>
                  {currentFeaturedPoem.first_line && (
                    <p className="text-xs text-neutral-400 italic truncate">&ldquo;{currentFeaturedPoem.first_line}&rdquo;</p>
                  )}
                  {currentFeaturedPoem.written_location && (
                    <p className="text-[11px] text-neutral-500">— {currentFeaturedPoem.written_location}</p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-xs text-emerald-400 shrink-0">
                  <Check className="h-3 w-3" /> Live on /journey
                </span>
              </div>
            )
          }
          return (
            <p className="text-xs text-neutral-500 italic">
              No poem explicitly selected. Defaulting to the first available poem in your poetry collection.
            </p>
          )
        })()}
      </div>

      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : entries.length === 0 ? (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-12 text-center">
          <p className="text-neutral-400">No journey milestones found in database.</p>
          <button
            type="button"
            onClick={handleOpenAdd}
            className="mt-4 inline-flex items-center gap-2 text-sm text-amber-400 hover:underline"
          >
            <Plus className="h-4 w-4" /> Add your first milestone
          </button>
        </div>
      ) : (
        <>
          {/* Mobile Card View (md:hidden) */}
          <div className="space-y-3 md:hidden">
            {entries.map((entry, idx) => {
              const connCount =
                (entry.related_poems?.length ?? 0) +
                (entry.related_memories?.length ?? 0) +
                (entry.related_notebook?.length ?? 0)
              return (
                <div
                  key={entry.id}
                  className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 space-y-3"
                >
                  {/* Top Header Row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {/* Reordering Controls */}
                      <div className="flex items-center gap-0.5 bg-neutral-950 border border-neutral-800 rounded-lg p-0.5">
                        <button
                          type="button"
                          onClick={() => handleMoveOrder(entry, 'up')}
                          disabled={idx === 0}
                          className="min-h-[32px] min-w-[32px] flex items-center justify-center text-neutral-400 hover:text-amber-400 disabled:opacity-20 transition-colors cursor-pointer"
                          title="Move up"
                          aria-label="Move up"
                        >
                          <ChevronUp className="h-4 w-4" />
                        </button>
                        <span className="font-mono text-xs font-semibold text-amber-400 px-1">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleMoveOrder(entry, 'down')}
                          disabled={idx === entries.length - 1}
                          className="min-h-[32px] min-w-[32px] flex items-center justify-center text-neutral-400 hover:text-amber-400 disabled:opacity-20 transition-colors cursor-pointer"
                          title="Move down"
                          aria-label="Move down"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Chapter badge */}
                      <span className="rounded bg-neutral-800/90 border border-neutral-700/60 px-2 py-0.5 text-[11px] font-mono text-neutral-300">
                        {entry.chapter ? `Ch. ${entry.chapter}` : 'Milestone'}
                      </span>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(entry)}
                        className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-neutral-700/60 bg-neutral-800 text-neutral-300 hover:text-amber-300 hover:border-amber-500/30 transition-colors"
                        title="Edit milestone"
                        aria-label="Edit milestone"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(entry.id, entry.title)}
                        className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-neutral-700/60 bg-neutral-800 text-neutral-400 hover:text-red-400 hover:border-red-500/30 transition-colors"
                        title="Delete milestone"
                        aria-label="Delete milestone"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Title & Slug */}
                  <div>
                    <h3 className="font-medium text-base text-neutral-100">{entry.title}</h3>
                    <p className="text-xs text-neutral-500 font-mono mt-0.5 truncate">slug: {entry.slug}</p>
                  </div>

                  {/* Metadata Pills */}
                  <div className="flex items-center gap-2 flex-wrap text-xs">
                    {entry.year && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-neutral-800/80 px-2 py-0.5 text-neutral-300 font-mono text-[11px]">
                        {entry.year}
                      </span>
                    )}
                    {entry.location && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-neutral-800/80 px-2 py-0.5 text-neutral-400 text-[11px]">
                        📍 {entry.location}
                      </span>
                    )}
                    {connCount > 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 text-[11px] text-amber-400">
                        {connCount} linked
                      </span>
                    ) : (
                      <span className="text-[11px] text-neutral-600">No linked items</span>
                    )}
                  </div>

                  {entry.short_story && (
                    <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed border-t border-neutral-800/60 pt-2">
                      {entry.short_story}
                    </p>
                  )}
                </div>
              )
            })}
          </div>

          {/* Desktop Table View (hidden md:block) */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-900/50">
            <table className="w-full text-left text-sm text-neutral-300 min-w-[650px]">
              <thead className="border-b border-neutral-800 bg-neutral-900 text-xs uppercase tracking-wider text-neutral-400">
                <tr>
                  <th className="px-4 py-3.5 w-16">Order</th>
                  <th className="px-4 py-3.5">Title &amp; Chapter</th>
                  <th className="px-4 py-3.5">Period / Year</th>
                  <th className="px-4 py-3.5">Location</th>
                  <th className="px-4 py-3.5">Connected</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {entries.map((entry, idx) => {
                  const connCount =
                    (entry.related_poems?.length ?? 0) +
                    (entry.related_memories?.length ?? 0) +
                    (entry.related_notebook?.length ?? 0)
                  return (
                    <tr key={entry.id} className="hover:bg-neutral-850 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex flex-col items-center gap-0.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleMoveOrder(entry, 'up')}
                            disabled={idx === 0}
                            className="p-0.5 text-neutral-600 hover:text-amber-400 disabled:opacity-20 transition-colors cursor-pointer"
                            title="Move up"
                          >
                            <ChevronUp className="h-3.5 w-3.5" />
                          </button>
                          <span className="font-mono text-xs text-amber-400/80 leading-none">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleMoveOrder(entry, 'down')}
                            disabled={idx === entries.length - 1}
                            className="p-0.5 text-neutral-600 hover:text-amber-400 disabled:opacity-20 transition-colors cursor-pointer"
                            title="Move down"
                          >
                            <ChevronDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="font-medium text-neutral-100">{entry.title}</div>
                        <div className="text-xs text-neutral-500 font-mono">
                          chapter: {entry.chapter} · slug: {entry.slug}
                        </div>
                      </td>
                      <td className="px-4 py-4 text-neutral-300">{entry.year || '—'}</td>
                      <td className="px-4 py-4 text-neutral-400">{entry.location || '—'}</td>
                      <td className="px-4 py-4">
                        {connCount > 0 ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 text-xs text-amber-400">
                            {connCount} linked
                          </span>
                        ) : (
                          <span className="text-xs text-neutral-600">—</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(entry)}
                            className="rounded p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-amber-300 transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(entry.id, entry.title)}
                            className="rounded p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Modal Dialog */}
      {modalOpen && editingEntry && (
        <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/80 p-3 sm:p-6 backdrop-blur-sm">
          <div className="min-h-full flex items-start justify-center py-4 pb-36 sm:py-8">
            <div className="relative w-full max-w-2xl rounded-xl border border-neutral-800 bg-neutral-900 p-4 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <h2 className="text-lg font-semibold text-neutral-100">
                {editingEntry.id ? 'Edit Journey Milestone' : 'Add New Journey Milestone'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded p-1.5 text-neutral-400 hover:text-neutral-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-5">
              {/* Title + Slug */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editingEntry.title || ''}
                    onChange={(e) => setEditingEntry({ ...editingEntry, title: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="Manahari / School Years / South Korea"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Slug
                  </label>
                  <input
                    type="text"
                    value={editingEntry.slug || ''}
                    onChange={(e) => setEditingEntry({ ...editingEntry, slug: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="auto-generated if empty"
                  />
                </div>
              </div>

              {/* Chapter + Year */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Chapter Label
                  </label>
                  <input
                    type="text"
                    required
                    value={editingEntry.chapter || ''}
                    onChange={(e) => setEditingEntry({ ...editingEntry, chapter: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="Chapter I · Origins & Roots"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Period / Year Label
                  </label>
                  <input
                    type="text"
                    value={editingEntry.year || ''}
                    onChange={(e) => setEditingEntry({ ...editingEntry, year: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="Early years / 2065-2072"
                  />
                </div>
              </div>

              {/* Location + Institution */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    value={editingEntry.location || ''}
                    onChange={(e) => setEditingEntry({ ...editingEntry, location: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="Manahari, Nepal / South Korea"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Institution / School (Optional)
                  </label>
                  <input
                    type="text"
                    value={editingEntry.institution || ''}
                    onChange={(e) => setEditingEntry({ ...editingEntry, institution: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="Rastriya Rotary School"
                  />
                </div>
              </div>

              {/* Short Story */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Summary / Short Story
                </label>
                <textarea
                  rows={2}
                  value={editingEntry.short_story || ''}
                  onChange={(e) => setEditingEntry({ ...editingEntry, short_story: e.target.value })}
                  className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                  placeholder="The earliest chapters were shaped by familiar roads..."
                />
              </div>

              {/* Full Story */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Full Story
                </label>
                <textarea
                  rows={4}
                  value={editingEntry.full_story || ''}
                  onChange={(e) => setEditingEntry({ ...editingEntry, full_story: e.target.value })}
                  className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              {/* Cover Image */}
              <ImageUploader
                label="Cover Image"
                value={editingEntry.cover_image}
                onChange={(url) => setEditingEntry({ ...editingEntry, cover_image: url })}
                onRemove={() => setEditingEntry({ ...editingEntry, cover_image: '' })}
                folder="bikash-journey"
                aspectRatio="landscape"
              />

              {/* ── Related Content ─────────────────────────────────── */}
              <div className="border-t border-neutral-800 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-4">
                  Related Content
                  <span className="ml-2 font-normal text-neutral-600 normal-case tracking-normal">
                    — appears as &ldquo;From this chapter&rdquo; links on the journey page
                  </span>
                </p>
                <div className="space-y-4">
                  <RelatedPicker
                    label="Related Poems"
                    icon={<Feather className="h-3.5 w-3.5" />}
                    items={poemItems}
                    selected={editingEntry.related_poems ?? []}
                    onChange={(ids) => setEditingEntry({ ...editingEntry, related_poems: ids })}
                  />
                  <RelatedPicker
                    label="Related Memories"
                    icon={<Camera className="h-3.5 w-3.5" />}
                    items={memoryItems}
                    selected={editingEntry.related_memories ?? []}
                    onChange={(ids) => setEditingEntry({ ...editingEntry, related_memories: ids })}
                  />
                  <RelatedPicker
                    label="Related Notebook Entries"
                    icon={<BookOpen className="h-3.5 w-3.5" />}
                    items={notebookItems}
                    selected={editingEntry.related_notebook ?? []}
                    onChange={(ids) => setEditingEntry({ ...editingEntry, related_notebook: ids })}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm font-medium text-neutral-300 hover:bg-neutral-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2 text-sm font-medium text-neutral-950 hover:bg-amber-400 disabled:opacity-50 cursor-pointer"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Save Milestone</span>
                </button>
              </div>
            </form>
          </div>
          </div>
        </div>
      )}
    </div>
  )
}
