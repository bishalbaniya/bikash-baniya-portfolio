'use client'

import React, { useState, useEffect } from 'react'
import { SmartImage } from '@/components/media/SmartImage'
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
  Image as ImageIcon,
  Star,
  GripVertical,
  ChevronUp,
  ChevronDown,
} from 'lucide-react'
import type { Memory } from '@/lib/types/database'

export default function AdminMemoriesPage() {
  const [memories, setMemories] = useState<Memory[]>([])
  const [featuredIds, setFeaturedIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingMemory, setEditingMemory] = useState<Partial<Memory> | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  const supabase = createClient()

  const loadMemories = React.useCallback(async () => {
    try {
      const [memoriesRes, profileRes] = await Promise.all([
        supabase.from('memories').select('*').order('display_order', { ascending: true }),
        supabase.from('profile').select('social_links').eq('id', 1).maybeSingle(),
      ])

      const meta =
        profileRes.data?.social_links &&
        typeof profileRes.data.social_links === 'object' &&
        !Array.isArray(profileRes.data.social_links)
          ? (profileRes.data.social_links as Record<string, any>)
          : {}

      let fIds: string[] = Array.isArray(meta.featured_memory_ids) ? meta.featured_memory_ids : []

      if (memoriesRes.data) {
        setMemories(memoriesRes.data)
        const validIds = new Set(memoriesRes.data.map((m: Memory) => m.id))
        if (fIds.length === 0) {
          fIds = memoriesRes.data.filter((m: Memory) => m.is_featured).map((m: Memory) => m.id).slice(0, 3)
        } else {
          fIds = fIds.filter((id) => validIds.has(id)).slice(0, 3)
        }
        setFeaturedIds(fIds)
      }
      if (memoriesRes.error) console.error('Memories load error:', memoriesRes.error.message)
    } catch (err) {
      console.error('Failed to load memories:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    let ignore = false
    async function fetchData() {
      try {
        const [memoriesRes, profileRes] = await Promise.all([
          supabase.from('memories').select('*').order('display_order', { ascending: true }),
          supabase.from('profile').select('social_links').eq('id', 1).maybeSingle(),
        ])

        if (!ignore) {
          const meta =
            profileRes.data?.social_links &&
            typeof profileRes.data.social_links === 'object' &&
            !Array.isArray(profileRes.data.social_links)
              ? (profileRes.data.social_links as Record<string, any>)
              : {}

          let fIds: string[] = Array.isArray(meta.featured_memory_ids) ? meta.featured_memory_ids : []

          if (memoriesRes.data) {
            setMemories(memoriesRes.data)
            const validIds = new Set(memoriesRes.data.map((m: Memory) => m.id))
            if (fIds.length === 0) {
              fIds = memoriesRes.data.filter((m: Memory) => m.is_featured).map((m: Memory) => m.id).slice(0, 3)
            } else {
              fIds = fIds.filter((id) => validIds.has(id)).slice(0, 3)
            }
            setFeaturedIds(fIds)
          }
          if (memoriesRes.error) console.error('Memories load error:', memoriesRes.error.message)
          setLoading(false)
        }
      } catch (err) {
        if (!ignore) {
          console.error('Fetch memories error:', err)
          setLoading(false)
        }
      }
    }
    fetchData()
    return () => {
      ignore = true
    }
  }, [supabase])

  // Drag Auto-Scroll Effect: fast smooth scroll when dragging near edges, and wheel scrolling
  useEffect(() => {
    if (draggedIndex === null) return

    // Find the actual scroll container (the admin layout's <main> element)
    const getScrollContainer = (): HTMLElement | null => {
      const main = document.querySelector('main')
      if (main && main.scrollHeight > main.clientHeight) return main
      // Fallback: if main isn't the scroll container, use documentElement
      return document.scrollingElement as HTMLElement ?? document.documentElement
    }

    let animationFrameId: number | null = null
    let scrollSpeed = 0

    const handleDragOver = (e: DragEvent) => {
      e.preventDefault()
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'move'
      }

      const threshold = 220
      const y = e.clientY
      const height = window.innerHeight

      if (y > 0 && y < threshold) {
        const factor = (threshold - y) / threshold
        scrollSpeed = -Math.round(10 + Math.pow(factor, 1.3) * 50)
      } else if (y > height - threshold && y <= height) {
        const factor = (y - (height - threshold)) / threshold
        scrollSpeed = Math.round(10 + Math.pow(factor, 1.3) * 50)
      } else {
        scrollSpeed = 0
      }
    }

    const handleWheel = (e: WheelEvent) => {
      const container = getScrollContainer()
      if (container) {
        container.scrollTop += e.deltaY
      }
    }

    const scrollLoop = () => {
      if (scrollSpeed !== 0) {
        const container = getScrollContainer()
        if (container) {
          container.scrollTop += scrollSpeed
        }
      }
      animationFrameId = requestAnimationFrame(scrollLoop)
    }

    animationFrameId = requestAnimationFrame(scrollLoop)
    document.addEventListener('dragover', handleDragOver, { capture: true, passive: false })
    document.addEventListener('wheel', handleWheel, { capture: true, passive: true })

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId)
      document.removeEventListener('dragover', handleDragOver, { capture: true } as EventListenerOptions)
      document.removeEventListener('wheel', handleWheel, { capture: true } as EventListenerOptions)
    }
  }, [draggedIndex])

  const handleOpenAdd = () => {
    setEditingMemory({
      title: '',
      description: '',
      image: '',
      date: '',
      location: '',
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

  // FIFO 3-item featured queue: 1st, 2nd, 3rd. Clicking 4th removes 1st.
  const handleToggleFeatured = async (memory: Memory) => {
    const isCurrentlyFeatured = featuredIds.includes(memory.id)
    let nextFeaturedIds: string[]
    let evictedId: string | null = null

    if (isCurrentlyFeatured) {
      nextFeaturedIds = featuredIds.filter((id) => id !== memory.id)
    } else {
      if (featuredIds.length >= 3) {
        // 4th clicked: 1st goes out!
        evictedId = featuredIds[0]
        nextFeaturedIds = [...featuredIds.slice(1), memory.id]
      } else {
        nextFeaturedIds = [...featuredIds, memory.id]
      }
    }

    // Optimistic UI updates
    setFeaturedIds(nextFeaturedIds)
    setMemories((prev) =>
      prev.map((m) => {
        if (m.id === memory.id) {
          return { ...m, is_featured: !isCurrentlyFeatured }
        }
        if (evictedId && m.id === evictedId) {
          return { ...m, is_featured: false }
        }
        return m
      })
    )

    const rankLabels = ['1st', '2nd', '3rd']
    const newRank = nextFeaturedIds.indexOf(memory.id)
    const messageText = !isCurrentlyFeatured
      ? `"${memory.title || 'Memory'}" is now Featured (${rankLabels[newRank]} slot)${
          evictedId ? ' — previous 1st shifted out' : ''
        }`
      : `Removed "${memory.title || 'Memory'}" from Featured.`

    setMessage({ type: 'success', text: messageText })
    setTimeout(() => setMessage(null), 3500)

    try {
      // 1. Update memories table
      const updates = [
        supabase.from('memories').update({ is_featured: !isCurrentlyFeatured }).eq('id', memory.id),
      ]
      if (evictedId) {
        updates.push(supabase.from('memories').update({ is_featured: false }).eq('id', evictedId))
      }
      await Promise.all(updates)

      // 2. Persist queue in profile.social_links
      const { data: prof } = await supabase.from('profile').select('social_links').eq('id', 1).maybeSingle()
      const currentMeta =
        prof?.social_links && typeof prof.social_links === 'object' && !Array.isArray(prof.social_links)
          ? (prof.social_links as Record<string, any>)
          : {}

      await supabase
        .from('profile')
        .update({
          social_links: {
            ...currentMeta,
            featured_memory_ids: nextFeaturedIds,
          },
        })
        .eq('id', 1)

      await revalidateWebsite(['/', '/memories'])
    } catch (err) {
      console.error('Toggle featured failed:', err)
      loadMemories()
      setMessage({ type: 'error', text: 'Failed to update featured status' })
    }
  }

  const handleDropReorder = async (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex) return

    const updated = [...memories]
    const [moved] = updated.splice(fromIndex, 1)
    updated.splice(toIndex, 0, moved)

    const resequenced = updated.map((m, idx) => ({
      ...m,
      display_order: idx + 1,
    }))

    setMemories(resequenced)

    try {
      await Promise.all(
        resequenced.map((m) =>
          supabase.from('memories').update({ display_order: m.display_order }).eq('id', m.id)
        )
      )
      await revalidateWebsite(['/', '/memories'])
      setMessage({ type: 'success', text: 'Order updated successfully!' })
      setTimeout(() => setMessage(null), 2500)
    } catch (err) {
      console.error('Failed to update order in database:', err)
      loadMemories()
    }
  }

  const handleMoveOrder = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    if (targetIndex < 0 || targetIndex >= memories.length) return
    handleDropReorder(index, targetIndex)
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

      await revalidateWebsite(['/', '/memories'])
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
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { id: _ignored, ...insertPayload } = payload
        const res = await supabase.from('memories').insert([insertPayload]).select().single()
        error = res.error
        if (res.data) {
          setMemories((prev) => [...prev, res.data as Memory])
        }
      }

      if (error) throw error

      await revalidateWebsite(['/', '/memories'])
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
              draggable
              onDragStart={(e) => {
                setDraggedIndex(index)
                e.dataTransfer.effectAllowed = 'move'
                e.dataTransfer.setData('text/plain', String(index))
              }}
              onDragOver={(e) => {
                e.preventDefault()
                e.dataTransfer.dropEffect = 'move'
                if (dragOverIndex !== index) {
                  setDragOverIndex(index)
                }
              }}
              onDragLeave={() => {
                if (dragOverIndex === index) {
                  setDragOverIndex(null)
                }
              }}
              onDrop={(e) => {
                e.preventDefault()
                if (draggedIndex !== null && draggedIndex !== index) {
                  handleDropReorder(draggedIndex, index)
                }
                setDraggedIndex(null)
                setDragOverIndex(null)
              }}
              onDragEnd={() => {
                setDraggedIndex(null)
                setDragOverIndex(null)
              }}
              className={`group relative overflow-hidden rounded-xl border bg-neutral-900/60 p-4 transition-all flex flex-col justify-between cursor-grab active:cursor-grabbing select-none ${
                draggedIndex === index
                  ? 'opacity-40 scale-95 border-dashed border-amber-500/60 ring-2 ring-amber-500/20'
                  : dragOverIndex === index
                  ? 'border-amber-400 ring-2 ring-amber-400/40 bg-neutral-800'
                  : 'border border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900'
              }`}
            >
              <div>
                {/* Image Preview - Natural Aspect Ratio Container */}
                <div className="relative w-full overflow-hidden rounded-lg bg-neutral-950/80 border border-neutral-800 flex items-center justify-center p-2 min-h-[160px] max-h-[260px] select-none pointer-events-none">
                  {memory.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={memory.image}
                      alt={memory.title || 'Memory'}
                      draggable={false}
                      className="max-h-[240px] w-auto max-w-full object-contain rounded transition-transform group-hover:scale-[1.02] pointer-events-none select-none"
                    />
                  ) : (
                    <div className="flex h-32 items-center justify-center text-xs text-neutral-600 select-none pointer-events-none">
                      No image
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-auto">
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

                  {memory.location && (
                    <div className="text-[11px] text-neutral-400">
                      <span>{memory.location}</span>
                    </div>
                  )}

                  {memory.description && (
                    <p className="text-xs text-neutral-400 line-clamp-2 pt-1">
                      {memory.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Order Controls Bar & 1-Click Feature Toggle */}
              <div className="mt-4 pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-neutral-400 select-none">
                  <GripVertical className="h-4 w-4 text-neutral-500 group-hover:text-amber-400 transition-colors" />
                  <span className="font-mono text-[11px] text-neutral-500">
                    Pos: <strong className="text-amber-400 font-normal">#{index + 1}</strong>
                  </span>

                  {/* Up / Down position buttons */}
                  <div className="flex items-center gap-0.5 ml-1 bg-neutral-950/80 rounded border border-neutral-800 p-0.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleMoveOrder(index, 'up')
                      }}
                      disabled={index === 0}
                      className="p-1 rounded text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
                      title="Move position up"
                    >
                      <ChevronUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleMoveOrder(index, 'down')
                      }}
                      disabled={index === memories.length - 1}
                      className="p-1 rounded text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 disabled:opacity-20 disabled:pointer-events-none transition-colors cursor-pointer"
                      title="Move position down"
                    >
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* 1-Click Quick Feature Toggle with 1st, 2nd, 3rd slot labels */}
                {(() => {
                  const rankIndex = featuredIds.indexOf(memory.id)
                  const rankLabels = ['1st', '2nd', '3rd']
                  const isFeat = rankIndex >= 0

                  return (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleToggleFeatured(memory)
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                        isFeat
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 hover:bg-amber-500/30 shadow-sm'
                          : 'bg-neutral-800/80 text-neutral-400 border border-neutral-700/60 hover:text-neutral-200 hover:border-neutral-500'
                      }`}
                      title={
                        isFeat
                          ? `Currently #${rankIndex + 1} (${rankLabels[rankIndex]}) on Homepage. Click to remove.`
                          : 'Feature on Homepage (Max 3. Choosing a 4th removes the 1st)'
                      }
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${
                          isFeat ? 'fill-amber-400 text-amber-400' : 'text-neutral-400'
                        }`}
                      />
                      <span>{isFeat ? `Featured (${rankLabels[rankIndex]})` : 'Feature'}</span>
                    </button>
                  )
                })()}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Dialog */}
      {modalOpen && editingMemory && (
        <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/80 p-3 sm:p-6 backdrop-blur-sm">
          <div className="min-h-full flex items-start justify-center py-4 pb-36 sm:py-8">
            <div className="relative w-full max-w-lg rounded-2xl border border-neutral-800 bg-neutral-900 p-4 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <h2 className="text-lg font-semibold text-neutral-100">
                {editingMemory.id ? 'Edit Memory Fragment' : 'Upload Memory Fragment'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200"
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
        </div>
      )}
    </div>
  )
}
