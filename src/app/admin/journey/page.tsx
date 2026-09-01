'use client'

import React, { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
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
} from 'lucide-react'
import type { JourneyEntry } from '@/lib/types/database'

const CHAPTER_OPTIONS = [
  { value: 'manahari', label: 'Manahari (Early Years)' },
  { value: 'school-years', label: 'School Years' },
  { value: 'growing-years', label: 'Growing Years / SEE / +2' },
  { value: 'leaving-home', label: 'Leaving Home' },
  { value: 'south-korea', label: 'South Korea' },
  { value: 'still-writing', label: 'Present / Still Writing' },
]

export default function AdminJourneyPage() {
  const [entries, setEntries] = useState<JourneyEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState<Partial<JourneyEntry> | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const supabase = createClient()

  const loadEntries = React.useCallback(async () => {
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
    async function fetchData() {
      const { data, error } = await supabase
        .from('journey')
        .select('*')
        .order('display_order', { ascending: true })

      if (!ignore) {
        if (data) setEntries(data)
        if (error) console.error('Journey load error:', error.message)
        setLoading(false)
      }
    }
    fetchData()
    return () => {
      ignore = true
    }
  }, [supabase])

  const handleOpenAdd = () => {
    setEditingEntry({
      chapter: 'manahari',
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
      display_order: entries.length + 1,
      is_featured: true,
    })
    setModalOpen(true)
  }

  const handleOpenEdit = (entry: JourneyEntry) => {
    setEditingEntry(entry)
    setModalOpen(true)
  }

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return

    try {
      const { error } = await supabase.from('journey').delete().eq('id', id)
      if (error) throw error
      setMessage({ type: 'success', text: `Deleted "${title}"` })
      loadEntries()
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Delete failed' })
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingEntry) return
    setSaving(true)

    // Generate slug from title if empty
    const slug = editingEntry.slug || editingEntry.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'milestone'

    try {
      const payload = {
        ...editingEntry,
        slug,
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

      setMessage({ type: 'success', text: 'Journey milestone saved successfully!' })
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

      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : entries.length === 0 ? (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-12 text-center">
          <p className="text-neutral-400">No journey milestones found in database.</p>
          <button
            onClick={handleOpenAdd}
            className="mt-4 inline-flex items-center gap-2 text-sm text-amber-400 hover:underline"
          >
            <Plus className="h-4 w-4" /> Add your first milestone
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
          <table className="w-full text-left text-sm text-neutral-300">
            <thead className="border-b border-neutral-800 bg-neutral-900 text-xs uppercase tracking-wider text-neutral-400">
              <tr>
                <th className="px-4 py-3.5 w-16">Order</th>
                <th className="px-4 py-3.5">Title & Chapter</th>
                <th className="px-4 py-3.5">Period / Year</th>
                <th className="px-4 py-3.5">Location</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {entries.map((entry) => (
                <tr key={entry.id} className="hover:bg-neutral-850 transition-colors">
                  <td className="px-4 py-4 font-mono text-xs text-amber-400">
                    #{entry.display_order}
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-medium text-neutral-100">{entry.title}</div>
                    <div className="text-xs text-neutral-500 font-mono">
                      chapter: {entry.chapter} · slug: {entry.slug}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-neutral-300">{entry.year || '—'}</td>
                  <td className="px-4 py-4 text-neutral-400">{entry.location || '—'}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(entry)}
                        className="rounded p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-amber-300 transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(entry.id, entry.title)}
                        className="rounded p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Dialog */}
      {modalOpen && editingEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="relative my-8 w-full max-w-2xl rounded-xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <h2 className="text-lg font-semibold text-neutral-100">
                {editingEntry.id ? 'Edit Journey Milestone' : 'Add New Journey Milestone'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded p-1.5 text-neutral-400 hover:text-neutral-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-5">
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
                    placeholder="e.g. manahari (auto-generated if empty)"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Chapter
                  </label>
                  <select
                    value={editingEntry.chapter || 'manahari'}
                    onChange={(e) => setEditingEntry({ ...editingEntry, chapter: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                  >
                    {CHAPTER_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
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
                    placeholder="Early years / 2065-2072 / Now"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingEntry.display_order ?? 0}
                    onChange={(e) =>
                      setEditingEntry({ ...editingEntry, display_order: parseInt(e.target.value, 10) || 0 })
                    }
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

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

              <ImageUploader
                label="Cover Image"
                value={editingEntry.cover_image}
                onChange={(url) => setEditingEntry({ ...editingEntry, cover_image: url })}
                onRemove={() => setEditingEntry({ ...editingEntry, cover_image: '' })}
                folder="bikash-journey"
                aspectRatio="landscape"
              />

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
      )}
    </div>
  )
}
