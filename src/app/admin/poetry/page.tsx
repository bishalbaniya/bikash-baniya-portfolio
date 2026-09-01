'use client'

import React, { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  Plus,
  Edit2,
  Trash2,
  Loader2,
  Check,
  AlertCircle,
  X,
  Feather,
  Star,
} from 'lucide-react'
import type { Poem } from '@/lib/types/database'

const LANGUAGE_OPTIONS = [
  { value: 'ne', label: 'Nepali (नेपाली)' },
  { value: 'en', label: 'English' },
  { value: 'mixed', label: 'Mixed (द्विभाषिक)' },
  { value: 'other', label: 'Other' },
]

const POEM_TYPES = [
  { value: 'poem', label: 'Poem (कविता)' },
  { value: 'ghazal', label: 'Ghazal (गजल)' },
  { value: 'other', label: 'Other Writing' },
]

export default function AdminPoetryPage() {
  const [poems, setPoems] = useState<Poem[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingPoem, setEditingPoem] = useState<Partial<Poem> | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const supabase = createClient()

  const loadPoems = React.useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('poems')
        .select('*')
        .order('display_order', { ascending: true })

      if (data) setPoems(data)
      if (error) console.error('Poem load error:', error.message)
    } catch (err) {
      console.error('Failed to load poems:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    let ignore = false
    async function fetchData() {
      const { data, error } = await supabase
        .from('poems')
        .select('*')
        .order('display_order', { ascending: true })

      if (!ignore) {
        if (data) setPoems(data)
        if (error) console.error('Poem load error:', error.message)
        setLoading(false)
      }
    }
    fetchData()
    return () => {
      ignore = true
    }
  }, [supabase])

  const handleOpenAdd = () => {
    setEditingPoem({
      title: '',
      slug: '',
      language: 'ne',
      poem_type: 'poem',
      first_line: '',
      full_poem: '',
      written_at: '',
      written_location: '',
      audio_url: '',
      cover_image: '',
      homepage_featured: false,
      display_order: poems.length + 1,
    })
    setModalOpen(true)
  }

  const handleOpenEdit = (poem: Poem) => {
    setEditingPoem(poem)
    setModalOpen(true)
  }

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete poem "${title}"?`)) return

    try {
      const { error } = await supabase.from('poems').delete().eq('id', id)
      if (error) throw error
      setMessage({ type: 'success', text: `Deleted "${title}"` })
      loadPoems()
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Delete failed' })
    }
  }

  const handleToggleFeatured = async (poem: Poem) => {
    try {
      const nextState = !poem.homepage_featured
      const { error } = await supabase
        .from('poems')
        .update({ homepage_featured: nextState, updated_at: new Date().toISOString() })
        .eq('id', poem.id)

      if (error) throw error
      loadPoems()
    } catch (err) {
      console.error('Featured toggle error:', err)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingPoem) return
    setSaving(true)

    const slug =
      editingPoem.slug ||
      editingPoem.title
        ?.toLowerCase()
        .replace(/[^a-z0-9\u0900-\u097F]+/g, '-')
        .replace(/(^-|-$)/g, '') ||
      'poem'

    try {
      const payload = {
        ...editingPoem,
        slug,
        updated_at: new Date().toISOString(),
      }

      let error
      if (editingPoem.id) {
        const res = await supabase.from('poems').update(payload).eq('id', editingPoem.id)
        error = res.error
      } else {
        const res = await supabase.from('poems').insert([payload])
        error = res.error
      }

      if (error) throw error

      setMessage({ type: 'success', text: 'Poem saved successfully!' })
      setModalOpen(false)
      setEditingPoem(null)
      loadPoems()
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      console.error('Save poem error:', err)
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Failed to save poem' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight text-neutral-100 flex items-center gap-3">
            <Feather className="h-7 w-7 text-amber-400" />
            Poetry & Ghazals Studio
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Compose and manage poems, ghazals, and multilingual verses.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-medium text-neutral-950 hover:bg-amber-400 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New Poem / Ghazal</span>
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
      ) : poems.length === 0 ? (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-12 text-center">
          <p className="text-neutral-400">No poems or ghazals found in database.</p>
          <button
            onClick={handleOpenAdd}
            className="mt-4 inline-flex items-center gap-2 text-sm text-amber-400 hover:underline"
          >
            <Plus className="h-4 w-4" /> Compose your first poem
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
          <table className="w-full text-left text-sm text-neutral-300">
            <thead className="border-b border-neutral-800 bg-neutral-900 text-xs uppercase tracking-wider text-neutral-400">
              <tr>
                <th className="px-4 py-3.5 w-12">Featured</th>
                <th className="px-4 py-3.5 w-16">Order</th>
                <th className="px-4 py-3.5">Title & Excerpt</th>
                <th className="px-4 py-3.5">Type / Language</th>
                <th className="px-4 py-3.5">Location & Date</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {poems.map((poem) => (
                <tr key={poem.id} className="hover:bg-neutral-850 transition-colors">
                  <td className="px-4 py-4 text-center">
                    <button
                      onClick={() => handleToggleFeatured(poem)}
                      title={poem.homepage_featured ? 'Featured on home' : 'Click to feature on home'}
                      className={`p-1 rounded transition-colors ${
                        poem.homepage_featured
                          ? 'text-amber-400 hover:text-amber-300'
                          : 'text-neutral-600 hover:text-neutral-400'
                      }`}
                    >
                      <Star className={`h-4 w-4 ${poem.homepage_featured ? 'fill-amber-400' : ''}`} />
                    </button>
                  </td>
                  <td className="px-4 py-4 font-mono text-xs text-amber-400">
                    #{poem.display_order}
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-medium text-neutral-100">{poem.title}</div>
                    {poem.first_line && (
                      <div className="text-xs text-neutral-400 truncate max-w-sm">
                        {poem.first_line}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-neutral-800 px-2 py-0.5 text-xs text-neutral-300 font-medium">
                        {poem.poem_type}
                      </span>
                      <span className="rounded bg-neutral-800/60 px-1.5 py-0.5 text-xs text-neutral-400 uppercase font-mono">
                        {poem.language}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-neutral-400 text-xs">
                    {poem.written_location || poem.written_at || '—'}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(poem)}
                        className="rounded p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-amber-300 transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(poem.id, poem.title)}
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
      {modalOpen && editingPoem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="relative my-8 w-full max-w-2xl rounded-xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <h2 className="text-lg font-semibold text-neutral-100">
                {editingPoem.id ? 'Edit Poem / Ghazal' : 'Compose New Poem / Ghazal'}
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
                    value={editingPoem.title || ''}
                    onChange={(e) => setEditingPoem({ ...editingPoem, title: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="मनाहारी / Lines in Transit"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Slug
                  </label>
                  <input
                    type="text"
                    value={editingPoem.slug || ''}
                    onChange={(e) => setEditingPoem({ ...editingPoem, slug: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="manahari / lines-in-transit"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Language
                  </label>
                  <select
                    value={editingPoem.language || 'ne'}
                    onChange={(e) => setEditingPoem({ ...editingPoem, language: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Poem Type
                  </label>
                  <select
                    value={editingPoem.poem_type || 'poem'}
                    onChange={(e) => setEditingPoem({ ...editingPoem, poem_type: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                  >
                    {POEM_TYPES.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingPoem.display_order ?? 0}
                    onChange={(e) =>
                      setEditingPoem({ ...editingPoem, display_order: parseInt(e.target.value, 10) || 0 })
                    }
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  First Line / Excerpt (Summary for list view)
                </label>
                <input
                  type="text"
                  value={editingPoem.first_line || ''}
                  onChange={(e) => setEditingPoem({ ...editingPoem, first_line: e.target.value })}
                  className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                  placeholder="घरको छाना, मा बाच्छेको आवाज़..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Full Poem (Stanzas separated by double enters)
                </label>
                <textarea
                  rows={8}
                  required
                  value={editingPoem.full_poem || ''}
                  onChange={(e) => setEditingPoem({ ...editingPoem, full_poem: e.target.value })}
                  className="w-full font-serif leading-relaxed rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                  placeholder="मनाहारीको घाँसको मैदानमा&#10;बिरुवाहरूले बोकेका सपनाहरू...&#10;&#10;अर्को हरफ..."
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Written Location
                  </label>
                  <input
                    type="text"
                    value={editingPoem.written_location || ''}
                    onChange={(e) => setEditingPoem({ ...editingPoem, written_location: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="Manahari / Seoul, South Korea"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Written Date / Year
                  </label>
                  <input
                    type="text"
                    value={editingPoem.written_at || ''}
                    onChange={(e) => setEditingPoem({ ...editingPoem, written_at: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="2023 / 2079"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={editingPoem.homepage_featured || false}
                  onChange={(e) =>
                    setEditingPoem({ ...editingPoem, homepage_featured: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-neutral-700 bg-neutral-950 text-amber-500 focus:ring-amber-500"
                />
                <label htmlFor="featured" className="text-xs text-neutral-300 cursor-pointer">
                  Feature this poem on the Homepage (&quot;Words Along The Way&quot;)
                </label>
              </div>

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
                  <span>Save Poem</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
