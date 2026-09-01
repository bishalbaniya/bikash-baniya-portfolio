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
  Upload,
  Volume2,
  Image as ImageIcon,
  Languages,
} from 'lucide-react'
import type { Poem } from '@/lib/types/database'
import { CLOUDINARY_FOLDERS } from '@/lib/cloudinary-constants'

const LANGUAGE_OPTIONS = [
  { value: 'ne', label: 'Nepali (नेपाली)' },
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'Hindi (हिन्दी)' },
  { value: 'ko', label: 'Korean (한국어)' },
  { value: 'ja', label: 'Japanese (日本語)' },
  { value: 'mixed', label: 'Mixed (द्विभाषिक)' },
]

const POEM_TYPES = [
  { value: 'poem', label: 'Poem (कविता)' },
  { value: 'ghazal', label: 'Ghazal (गजल)' },
  { value: 'free-verse', label: 'Free Verse (मुक्तक)' },
  { value: 'haiku', label: 'Haiku (हाइकु)' },
  { value: 'other', label: 'Other Writing' },
]

interface TranslationData {
  title: string
  content: string
  audio_url: string
}

type TranslationsMap = Record<string, TranslationData>

export default function AdminPoetryPage() {
  const [poems, setPoems] = useState<Poem[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingPoem, setEditingPoem] = useState<Partial<Poem> | null>(null)
  const [translations, setTranslations] = useState<TranslationsMap>({
    en: { title: '', content: '', audio_url: '' },
    ne: { title: '', content: '', audio_url: '' },
    hi: { title: '', content: '', audio_url: '' },
    ko: { title: '', content: '', audio_url: '' },
    ja: { title: '', content: '', audio_url: '' },
  })
  const [activeTab, setActiveTab] = useState<'main' | 'en' | 'ne' | 'hi' | 'ko' | 'ja'>('main')
  const [uploadingImage, setUploadingImage] = useState(false)
  const [uploadingAudio, setUploadingAudio] = useState(false)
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
    setTranslations({
      en: { title: '', content: '', audio_url: '' },
      ne: { title: '', content: '', audio_url: '' },
      hi: { title: '', content: '', audio_url: '' },
      ko: { title: '', content: '', audio_url: '' },
      ja: { title: '', content: '', audio_url: '' },
    })
    setActiveTab('main')
    setModalOpen(true)
  }

  const handleOpenEdit = (poem: Poem) => {
    setEditingPoem(poem)
    const rawTr = (poem.translations as Record<string, { title?: string; content?: string; full_poem?: string; audio_url?: string }>) || {}
    setTranslations({
      en: {
        title: rawTr.en?.title || '',
        content: rawTr.en?.content || rawTr.en?.full_poem || '',
        audio_url: rawTr.en?.audio_url || '',
      },
      ne: {
        title: rawTr.ne?.title || '',
        content: rawTr.ne?.content || rawTr.ne?.full_poem || '',
        audio_url: rawTr.ne?.audio_url || '',
      },
      hi: {
        title: rawTr.hi?.title || '',
        content: rawTr.hi?.content || rawTr.hi?.full_poem || '',
        audio_url: rawTr.hi?.audio_url || '',
      },
      ko: {
        title: rawTr.ko?.title || '',
        content: rawTr.ko?.content || rawTr.ko?.full_poem || '',
        audio_url: rawTr.ko?.audio_url || '',
      },
      ja: {
        title: rawTr.ja?.title || '',
        content: rawTr.ja?.content || rawTr.ja?.full_poem || '',
        audio_url: rawTr.ja?.audio_url || '',
      },
    })
    setActiveTab('main')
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

  const handleMediaUpload = async (file: File, type: 'image' | 'audio', targetKey?: string) => {
    if (type === 'image') setUploadingImage(true)
    if (type === 'audio') setUploadingAudio(true)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append(
        'folder',
        type === 'image' ? CLOUDINARY_FOLDERS.poetryCovers : CLOUDINARY_FOLDERS.poetryAudio
      )

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()
      if (!res.ok || !data.url) {
        throw new Error(data.error || 'Upload failed')
      }

      if (type === 'image') {
        setEditingPoem((prev) => (prev ? { ...prev, cover_image: data.url } : null))
      } else if (type === 'audio') {
        if (targetKey && targetKey !== 'main') {
          setTranslations((prev) => ({
            ...prev,
            [targetKey]: {
              ...prev[targetKey],
              audio_url: data.url,
            },
          }))
        } else {
          setEditingPoem((prev) => (prev ? { ...prev, audio_url: data.url } : null))
        }
      }

      setMessage({ type: 'success', text: `${type === 'image' ? 'Image' : 'Voice track'} uploaded!` })
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Upload failed' })
    } finally {
      setUploadingImage(false)
      setUploadingAudio(false)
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
      // Clean up empty translation objects
      const cleanTranslations: Record<string, TranslationData> = {}
      Object.entries(translations).forEach(([lang, val]) => {
        if (val.title || val.content || val.audio_url) {
          cleanTranslations[lang] = val
        }
      })

      const payload = {
        ...editingPoem,
        slug,
        translations: cleanTranslations,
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

      setMessage({ type: 'success', text: 'Poem & translations saved successfully!' })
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
            Manage poems, ghazals, multi-language translations (EN/NE/HI/KO/JA), and spoken voice recitations.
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
          <p className="text-neutral-400">No poems or ghazals found in archive database.</p>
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
                <th className="px-4 py-3.5">Audio & Translations</th>
                <th className="px-4 py-3.5">Location & Date</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {poems.map((poem) => {
                const tr = (poem.translations as Record<string, unknown>) || {}
                const langCount = Object.keys(tr).length

                return (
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
                    <td className="px-4 py-4 text-xs">
                      <div className="flex items-center gap-2">
                        {poem.audio_url ? (
                          <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                            <Volume2 className="h-3 w-3" /> Voice
                          </span>
                        ) : (
                          <span className="text-neutral-500 text-[11px]">No audio</span>
                        )}
                        {langCount > 0 && (
                          <span className="text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded text-[11px] font-mono">
                            +{langCount} lang
                          </span>
                        )}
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
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Dialog */}
      {modalOpen && editingPoem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto">
          <div className="relative my-8 w-full max-w-3xl rounded-xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <h2 className="text-lg font-semibold text-neutral-100 flex items-center gap-2">
                <Feather className="h-5 w-5 text-amber-400" />
                <span>{editingPoem.id ? 'Edit Poem & Translations' : 'Compose New Poem / Ghazal'}</span>
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded p-1.5 text-neutral-400 hover:text-neutral-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Language and Translation Navigation Tabs */}
            <div className="mt-4 flex flex-wrap gap-1 border-b border-neutral-800 pb-2">
              <button
                type="button"
                onClick={() => setActiveTab('main')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  activeTab === 'main'
                    ? 'bg-amber-500 text-neutral-950'
                    : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200'
                }`}
              >
                Primary Poem ({editingPoem.language?.toUpperCase() || 'NE'})
              </button>
              {(['en', 'ne', 'hi', 'ko', 'ja'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setActiveTab(lang)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md flex items-center gap-1 transition-colors ${
                    activeTab === lang
                      ? 'bg-amber-500 text-neutral-950'
                      : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200'
                  }`}
                >
                  <Languages className="h-3 w-3" />
                  <span>{lang.toUpperCase()} Translation</span>
                  {translations[lang]?.content ? <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> : null}
                </button>
              ))}
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-5">
              {activeTab === 'main' ? (
                <>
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
                        Slug (URL identifier)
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
                        Original Language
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
                      First Line / Excerpt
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
                      Full Poem Content (Double enters separate stanzas)
                    </label>
                    <textarea
                      rows={8}
                      required
                      value={editingPoem.full_poem || ''}
                      onChange={(e) => setEditingPoem({ ...editingPoem, full_poem: e.target.value })}
                      className="w-full font-serif leading-relaxed rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                      placeholder="कविताको मूल पाठ..."
                    />
                  </div>

                  {/* Media uploads: Voice Audio & Cover Image */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2 border-t border-neutral-800">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center gap-1.5">
                        <Volume2 className="h-3.5 w-3.5 text-amber-400" />
                        <span>Spoken Voice Recitation (Audio)</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={editingPoem.audio_url || ''}
                          onChange={(e) => setEditingPoem({ ...editingPoem, audio_url: e.target.value })}
                          className="flex-1 rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-xs text-neutral-100 focus:border-amber-500 focus:outline-none font-mono"
                          placeholder="https://res.cloudinary.com/... or /audio/..."
                        />
                        <label className="inline-flex items-center gap-1 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-700 cursor-pointer">
                          {uploadingAudio ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="audio/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0]
                              if (f) handleMediaUpload(f, 'audio', 'main')
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center gap-1.5">
                        <ImageIcon className="h-3.5 w-3.5 text-amber-400" />
                        <span>Cover Image (Cloudinary)</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={editingPoem.cover_image || ''}
                          onChange={(e) => setEditingPoem({ ...editingPoem, cover_image: e.target.value })}
                          className="flex-1 rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-xs text-neutral-100 focus:border-amber-500 focus:outline-none font-mono"
                          placeholder="https://res.cloudinary.com/..."
                        />
                        <label className="inline-flex items-center gap-1 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-700 cursor-pointer">
                          {uploadingImage ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0]
                              if (f) handleMediaUpload(f, 'image')
                            }}
                          />
                        </label>
                      </div>
                    </div>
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
                        placeholder="Manahari, Nepal / Seoul, South Korea"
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
                        placeholder="2023 / 2079 BS"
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
                </>
              ) : (
                /* Language Translation Tab */
                <div className="space-y-4 rounded-lg border border-neutral-800 bg-neutral-950/60 p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-neutral-200 uppercase tracking-wider">
                      {activeTab.toUpperCase()} Translation Details
                    </h3>
                    <span className="text-xs text-neutral-500">Stored in JSONB translations</span>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Translated Title ({activeTab.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={translations[activeTab]?.title || ''}
                      onChange={(e) =>
                        setTranslations({
                          ...translations,
                          [activeTab]: { ...translations[activeTab], title: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                      placeholder={`Title in ${activeTab.toUpperCase()}...`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                      Translated Poem Content ({activeTab.toUpperCase()})
                    </label>
                    <textarea
                      rows={8}
                      value={translations[activeTab]?.content || ''}
                      onChange={(e) =>
                        setTranslations({
                          ...translations,
                          [activeTab]: { ...translations[activeTab], content: e.target.value },
                        })
                      }
                      className="w-full font-serif leading-relaxed rounded-lg border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                      placeholder={`Translated poem content in ${activeTab.toUpperCase()}...`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center gap-1.5">
                      <Volume2 className="h-3.5 w-3.5 text-amber-400" />
                      <span>Spoken Voice Recitation in {activeTab.toUpperCase()}</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={translations[activeTab]?.audio_url || ''}
                        onChange={(e) =>
                          setTranslations({
                            ...translations,
                            [activeTab]: { ...translations[activeTab], audio_url: e.target.value },
                          })
                        }
                        className="flex-1 rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-xs text-neutral-100 focus:border-amber-500 focus:outline-none font-mono"
                        placeholder="https://res.cloudinary.com/... or /audio/..."
                      />
                      <label className="inline-flex items-center gap-1 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-700 cursor-pointer">
                        {uploadingAudio ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                        <span>Upload Voice</span>
                        <input
                          type="file"
                          accept="audio/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0]
                            if (f) handleMediaUpload(f, 'audio', activeTab)
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}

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
                  <span>Save Poem & Multilingual Data</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
