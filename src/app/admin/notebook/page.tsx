'use client'

import { EditorDialog, useEditor } from '@/components/admin/Editing'
import React, { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { revalidateWebsite } from '@/app/actions/revalidate'
import { ImageUploader } from '@/components/admin/ImageUploader'
import { Plus, Edit2, Trash2, Loader2, Check, AlertCircle, X, BookOpen } from 'lucide-react'
import type { NotebookEntry } from '@/lib/types/database'

export default function AdminNotebookPage() {
  const [entries, setEntries] = useState<NotebookEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState<Partial<NotebookEntry> | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const editor = useEditor(modalOpen, entries, true)
  const supabase = createClient()

  const loadEntries = React.useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('notebook')
        .select('*')
        .order('created_at', { ascending: false })

      if (data) setEntries(data)
      if (error) setMessage({ type: 'error', text: error.message })
    } catch (err) {
      console.error('Failed to load notebook entries:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    queueMicrotask(loadEntries)
  }, [loadEntries])

  const handleOpenAdd = () => {
    setEditingEntry({
      published: false,
      title: '',
      slug: '',
      content: '',
      cover_image: '',
      date: new Date().toISOString().split('T')[0],
      location: 'South Korea',
      language: 'en',
      is_featured: true,
    })
    editor.mark(false)
    setModalOpen(true)
  }

  // Auto-open create modal if navigated with ?new=true
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      if (params.get('new') === 'true' || params.get('create') === 'true') {
        window.history.replaceState(null, '', window.location.pathname)
        queueMicrotask(handleOpenAdd)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleOpenEdit = (entry: NotebookEntry) => {
    setEditingEntry(entry)
    editor.mark(false)
    setModalOpen(true)
  }

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('edit')
    const match = entries.find((item) => item.id === id)
    if (match) {
      window.history.replaceState(null, '', window.location.pathname)
      queueMicrotask(() => handleOpenEdit(match))
    }
  })
  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return

    try {
      const { error } = await supabase.from('notebook').delete().eq('id', id)
      if (error) throw error
      await revalidateWebsite(['/', '/notebook'])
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

    const slug =
      editingEntry.slug ||
      editingEntry.title
        ?.toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
        .replace(/(^-|-$)/g, '') ||
      'note'

    try {
      if (!/^[\p{L}\p{N}\p{M}_-]+$/u.test(slug))
        throw Error('Use letters, digits, hyphens or underscores for the slug')
      if (!editingEntry.title?.trim() || !editingEntry.content?.trim())
        throw Error('Title and article text are required.')
      const payload = {
        ...editingEntry,
        slug,
        updated_at: new Date().toISOString(),
      }

      let error
      if (editingEntry.id) {
        const res = await supabase.from('notebook').update(payload).eq('id', editingEntry.id)
        error = res.error
      } else {
        const res = await supabase.from('notebook').insert([payload])
        error = res.error
      }

      if (error) throw error

      await revalidateWebsite(['/', '/notebook'])
      setMessage({ type: 'success', text: 'Notebook entry saved successfully!' })
      setModalOpen(false)
      setEditingEntry(null)
      loadEntries()
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      console.error('Save notebook error:', err)
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Failed to save entry' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight text-neutral-100 flex items-center gap-3">
            <BookOpen className="h-7 w-7 text-amber-400" />
            Notebook
          </h1>
          <p className="mt-1 text-sm text-neutral-400">Edit entries and choose which ones to publish.</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-medium text-neutral-950 hover:bg-amber-400 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New entry</span>
        </button>
      </div>

      {editor.controls}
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
          <p className="text-neutral-400">No notebook entries found in database.</p>
          <button
            onClick={handleOpenAdd}
            className="mt-4 inline-flex items-center gap-2 text-sm text-amber-400 hover:underline"
          >
            <Plus className="h-4 w-4" /> Write your first observation
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => (
            <div
              hidden={!editor.matches(entry)}
              key={entry.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-neutral-800 bg-neutral-900/50 p-5 hover:border-neutral-700 hover:bg-neutral-900/80 transition-all"
            >
              <div className="space-y-1 max-w-2xl">
                <small className="publication">{entry.published === false ? 'Draft' : 'Published'}</small>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-neutral-100">{entry.title}</h3>
                  <span className="font-mono text-xs text-neutral-500">/{entry.slug}</span>
                </div>
                <p className="text-xs text-neutral-400 line-clamp-2">{entry.content}</p>
                <div className="flex items-center gap-3 text-[11px] text-neutral-500 pt-1">
                  {entry.date && <span>Date: {entry.date}</span>}
                  {entry.location && <span>· Location: {entry.location}</span>}
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  onClick={() => handleOpenEdit(entry)}
                  className="rounded p-2 text-neutral-400 hover:bg-neutral-800 hover:text-amber-300 transition-colors"
                  title="Edit"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(entry.id, entry.title)}
                  className="rounded p-2 text-neutral-400 hover:bg-neutral-800 hover:text-red-400 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Dialog */}
      {modalOpen && editingEntry && (
        <EditorDialog
          label="Notebook editor"
          close={() => {
            if (editor.discard()) setModalOpen(false)
          }}
        >
          <div className="min-h-full flex items-start justify-center py-4 pb-36 sm:py-8">
            <div className="relative w-full max-w-2xl rounded-xl border border-neutral-800 bg-neutral-900 p-4 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <h2 className="text-lg font-semibold text-neutral-100">
                  {editingEntry.id ? 'Edit Observation' : 'Write New entry'}
                </h2>
                <button
                  aria-label="Close editor"
                  onClick={() => {
                    if (editor.discard()) setModalOpen(false)
                  }}
                  className="rounded p-1.5 text-neutral-400 hover:text-neutral-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onChange={() => editor.mark(true)} onSubmit={handleSave} className="mt-6 space-y-5">
                {message?.type === 'error' && (
                  <p role="alert" className="text-red-300">
                    {message.text}
                  </p>
                )}
                <label className="publish">
                  <input
                    type="checkbox"
                    checked={editingEntry.published !== false}
                    onChange={(e) => setEditingEntry({ ...editingEntry, published: e.target.checked })}
                  />{' '}
                  Published on save
                </label>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="notebook-1"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                    >
                      Title
                    </label>
                    <input
                      id="notebook-1"
                      type="text"
                      required
                      value={editingEntry.title || ''}
                      onChange={(e) => setEditingEntry({ ...editingEntry, title: e.target.value })}
                      className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                      placeholder="The Weight of a Name / Winter Rice"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notebook-2"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                    >
                      Slug
                    </label>
                    <input
                      id="notebook-2"
                      type="text"
                      value={editingEntry.slug || ''}
                      onChange={(e) => setEditingEntry({ ...editingEntry, slug: e.target.value })}
                      className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                      placeholder="weight-of-a-name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="notebook-3"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                    >
                      Date
                    </label>
                    <input
                      id="notebook-3"
                      type="date"
                      value={editingEntry.date || ''}
                      onChange={(e) => setEditingEntry({ ...editingEntry, date: e.target.value })}
                      className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notebook-4"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                    >
                      Location
                    </label>
                    <input
                      id="notebook-4"
                      type="text"
                      value={editingEntry.location || ''}
                      onChange={(e) => setEditingEntry({ ...editingEntry, location: e.target.value })}
                      className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                      placeholder="Seoul, South Korea / Manahari"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notebook-5"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                  >
                    Observation Content
                  </label>
                  <textarea
                    id="notebook-5"
                    rows={6}
                    required
                    value={editingEntry.content || ''}
                    onChange={(e) => setEditingEntry({ ...editingEntry, content: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="In Korean, my name takes a different shape..."
                  />
                </div>

                <ImageUploader
                  label="Cover Image (Optional)"
                  value={editingEntry.cover_image}
                  onChange={(url) => {
                    editor.mark(true)
                    setEditingEntry({ ...editingEntry, cover_image: url })
                  }}
                  onRemove={() => {
                    editor.mark(true)
                    setEditingEntry({ ...editingEntry, cover_image: '' })
                  }}
                  folder="bikash-notebook"
                  aspectRatio="landscape"
                />

                <div className="flex justify-end gap-3 pt-4 border-t border-neutral-800">
                  <button
                    type="button"
                    onClick={() => {
                      if (editor.discard()) setModalOpen(false)
                    }}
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
                    <span>Save entry</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </EditorDialog>
      )}
    </div>
  )
}
