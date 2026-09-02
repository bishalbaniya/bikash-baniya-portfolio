'use client'

import React, { useState, useEffect } from 'react'
import { SmartImage } from '@/components/media/SmartImage'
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
  Image as ImageIcon,
  ChevronUp,
  ChevronDown,
} from 'lucide-react'
import type { Memory } from '@/lib/types/database'

const CATEGORY_OPTIONS = [
  { value: 'manahari', label: 'Manahari' },
  { value: 'school', label: 'School & Growing Up' },
  { value: 'places', label: 'Places / Cities' },
  { value: 'korea', label: 'South Korea' },
  { value: 'friends', label: 'Friends & Encounters' },
  { value: 'other', label: 'Ordinary Days / Other' },
]

export default function AdminMemoriesPage() {
  const [memories, setMemories] = useState<Memory[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingMemory, setEditingMemory] = useState<Partial<Memory> | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const supabase = createClient()

  const loadMemories = React.useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('memories')
        .select('*')
        .order('display_order', { ascending: true })

      if (data) setMemories(data)
      if (error) console.error('Memories load error:', error.message)
    } catch (err) {
      console.error('Failed to load memories:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    let ignore = false
    async function fetchData() {
      const { data, error } = await supabase
        .from('memories')
        .select('*')
        .order('display_order', { ascending: true })

      if (!ignore) {
        if (data) setMemories(data)
        if (error) console.error('Memories load error:', error.message)
        setLoading(false)
      }
    }
    fetchData()
    return () => {
      ignore = true
    }
  }, [supabase])

  const handleOpenAdd = () => {
    setEditingMemory({
      title: '',
      description: '',
      image: '',
      date: '',
      location: '',
      category: 'places',
      quote_or_thought: '',
      is_featured: false,
      display_order: memories.length + 1,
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

  const handleOpenEdit = (memory: Memory) => {
    setEditingMemory(memory)
    setModalOpen(true)
  }

  const handleMoveOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    if (targetIndex < 0 || targetIndex >= memories.length) return

    const current = memories[index]
    const target = memories[targetIndex]
    const currentOrder = current.display_order ?? (index + 1)
    const targetOrder = target.display_order ?? (targetIndex + 1)

    // Optimistic update
    const updated = [...memories]
    updated[index] = { ...target, display_order: currentOrder }
    updated[targetIndex] = { ...current, display_order: targetOrder }
    setMemories(updated)

    try {
      await Promise.all([
        supabase.from('memories').update({ display_order: targetOrder }).eq('id', current.id),
        supabase.from('memories').update({ display_order: currentOrder }).eq('id', target.id),
      ])
    } catch (err) {
      console.error('Failed to swap memory order:', err)
      loadMemories()
    }
  }

  const handleDelete = async (id: string, title?: string | null) => {
    const label = title ? `"${title}"` : 'this memory fragment'
    if (!confirm(`Are you sure you want to delete ${label}?`)) return

    const memoryToDelete = memories.find((m) => m.id === id)

    // Optimistic removal
    setMemories((prev) => prev.filter((m) => m.id !== id))

    try {
      const { error } = await supabase.from('memories').delete().eq('id', id)
      if (error) throw error

      // Remove from Cloudinary if image exists
      if (memoryToDelete?.image && memoryToDelete.image.includes('cloudinary.com')) {
        fetch('/api/upload', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: memoryToDelete.image }),
        }).catch((err) => console.warn('Cloudinary delete note:', err))
      }

      setMessage({ type: 'success', text: 'Memory fragment deleted' })
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      loadMemories()
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Delete failed' })
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingMemory || !editingMemory.image) {
      alert('Please upload an image for this memory.')
      return
    }
    setSaving(true)

    try {
      const payload = {
        ...editingMemory,
        updated_at: new Date().toISOString(),
      }

      // Fast optimistic update
      if (editingMemory.id) {
        setMemories((prev) =>
          prev.map((m) => (m.id === editingMemory.id ? { ...m, ...payload } : m))
        )
      }

      setModalOpen(false)
      const currentEditing = editingMemory
      setEditingMemory(null)

      let error
      if (currentEditing.id) {
        const res = await supabase.from('memories').update(payload).eq('id', currentEditing.id)
        error = res.error
      } else {
        const res = await supabase.from('memories').insert([payload]).select().single()
        error = res.error
        if (res.data) {
          setMemories((prev) => [...prev, res.data as Memory])
        }
      }

      if (error) throw error

      setMessage({ type: 'success', text: 'Memory fragment saved successfully!' })
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      console.error('Save memory error:', err)
      loadMemories()
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Failed to save memory' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight text-neutral-100 flex items-center gap-3">
            <ImageIcon className="h-7 w-7 text-amber-400" />
            Memories &amp; Gallery Fragments
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Upload and organize photographs, visual memories, and places.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-medium text-neutral-950 hover:bg-amber-400 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Upload New Memory</span>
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
      ) : memories.length === 0 ? (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-12 text-center">
          <p className="text-neutral-400">No memories or photographs found in database.</p>
          <button
            onClick={handleOpenAdd}
            className="mt-4 inline-flex items-center gap-2 text-sm text-amber-400 hover:underline"
          >
            <Plus className="h-4 w-4" /> Upload your first photograph
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {memories.map((memory, index) => (
            <div
              key={memory.id}
              className="group relative overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 transition-all hover:border-neutral-700 hover:bg-neutral-900 flex flex-col justify-between"
            >
              <div>
                {/* Image Preview - Natural Aspect Ratio Container */}
                <div className="relative w-full overflow-hidden rounded-lg bg-neutral-950/80 border border-neutral-800 flex items-center justify-center p-2 min-h-[160px] max-h-[260px]">
                  {memory.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={memory.image}
                      alt={memory.title || 'Memory'}
                      className="max-h-[240px] w-auto max-w-full object-contain rounded transition-transform group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-32 items-center justify-center text-xs text-neutral-600">
                      No image
                    </div>
                  )}

                  {/* Featured Badge Pill */}
                  {memory.is_featured && (
                    <span className="absolute top-2 left-2 rounded-md bg-amber-500/90 px-2 py-0.5 text-[10px] font-semibold text-neutral-950 shadow">
                      ★ Featured
                    </span>
                  )}

                  {/* Action Buttons */}
                  <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleOpenEdit(memory)}
                      className="rounded-lg bg-neutral-900/90 p-1.5 text-neutral-200 border border-neutral-700/60 backdrop-blur hover:bg-neutral-800 hover:text-amber-400 transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(memory.id, memory.title)}
                      className="rounded-lg bg-neutral-900/90 p-1.5 text-neutral-200 border border-neutral-700/60 backdrop-blur hover:bg-neutral-800 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Memory Details */}
                <div className="mt-3.5 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-neutral-200 truncate">
                      {memory.title || 'Untitled Fragment'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11px] text-neutral-400">
                    <span className="rounded bg-neutral-800 px-1.5 py-0.5 capitalize">
                      {memory.category}
                    </span>
                    {memory.location && <span>· {memory.location}</span>}
                  </div>

                  {memory.description && (
                    <p className="text-xs text-neutral-400 line-clamp-2 pt-1">
                      {memory.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Order Controls Bar at Bottom of Card */}
              <div className="mt-4 pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs">
                <span className="font-mono text-neutral-500 text-[11px]">
                  Position: <strong className="text-amber-400 font-normal">#{index + 1}</strong>
                </span>

                <div className="flex items-center gap-1 bg-neutral-950/60 rounded-lg border border-neutral-800 p-0.5">
                  <button
                    onClick={() => handleMoveOrder(index, 'up')}
                    disabled={index === 0}
                    className="p-1 rounded text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 disabled:opacity-20 disabled:pointer-events-none transition-colors"
                    title="Move up"
                  >
                    <ChevronUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleMoveOrder(index, 'down')}
                    disabled={index === memories.length - 1}
                    className="p-1 rounded text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 disabled:opacity-20 disabled:pointer-events-none transition-colors"
                    title="Move down"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Dialog */}
      {modalOpen && editingMemory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="relative my-8 w-full max-w-xl rounded-xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <h2 className="text-lg font-semibold text-neutral-100">
                {editingMemory.id ? 'Edit Memory Fragment' : 'Upload New Memory Fragment'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded p-1.5 text-neutral-400 hover:text-neutral-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-5">
              <ImageUploader
                label="Photograph / Memory Image *"
                value={editingMemory.image}
                onChange={(url) => setEditingMemory({ ...editingMemory, image: url })}
                onRemove={() => setEditingMemory({ ...editingMemory, image: '' })}
                folder="bikash-gallery"
                aspectRatio="auto"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Title
                  </label>
                  <input
                    type="text"
                    value={editingMemory.title || ''}
                    onChange={(e) => setEditingMemory({ ...editingMemory, title: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="Morning in Manahari / Seoul Autumn"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Category
                  </label>
                  <select
                    value={editingMemory.category || 'places'}
                    onChange={(e) => setEditingMemory({ ...editingMemory, category: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    value={editingMemory.location || ''}
                    onChange={(e) => setEditingMemory({ ...editingMemory, location: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="Manahari / Seoul"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                    Captured Date / Year
                  </label>
                  <input
                    type="text"
                    value={editingMemory.date || ''}
                    onChange={(e) => setEditingMemory({ ...editingMemory, date: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="2023 / Autumn 2024"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Caption / Description
                </label>
                <textarea
                  rows={2}
                  value={editingMemory.description || ''}
                  onChange={(e) => setEditingMemory({ ...editingMemory, description: e.target.value })}
                  className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                  placeholder="The valley woke up the same way it always had..."
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="featured-memory"
                  checked={editingMemory.is_featured || false}
                  onChange={(e) =>
                    setEditingMemory({ ...editingMemory, is_featured: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-neutral-700 bg-neutral-950 text-amber-500 focus:ring-amber-500"
                />
                <label htmlFor="featured-memory" className="text-xs text-neutral-300 cursor-pointer">
                  Feature on Homepage (&quot;Life Fragments&quot;)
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
                  <span>Save Fragment</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
