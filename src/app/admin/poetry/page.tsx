'use client'

import { EditorDialog, useEditor } from '@/components/admin/Editing'
import React, { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { revalidateWebsite } from '@/app/actions/revalidate'
import {
  Plus,
  Edit2,
  Trash2,
  Loader2,
  Check,
  AlertCircle,
  X,
  Feather,
  Upload,
  Volume2,
  Languages,
  ChevronUp,
  ChevronDown,
  Star,
} from 'lucide-react'
import { ImageUploader } from '@/components/admin/ImageUploader'
import type { Poem } from '@/lib/types/database'
import { CLOUDINARY_FOLDERS } from '@/lib/cloudinary-constants'

// We will fetch languages from the database instead of using static ones.
// Default fallback if database fetch fails or is empty.
const FALLBACK_LANGUAGES = [
  { code: 'ne', name: 'Nepali (नेपाली)' },
  { code: 'en', name: 'English' },
]

interface TranslationData {
  title: string
  content: string
  audio_url: string
}

type TranslationsMap = Record<string, TranslationData>

function emptyTranslation(): TranslationData {
  return { title: '', content: '', audio_url: '' }
}

export default function AdminPoetryPage() {
  const [poems, setPoems] = useState<Poem[]>([])
  const [dbLanguages, setDbLanguages] = useState<{ code: string; name: string }[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingPoem, setEditingPoem] = useState<Partial<Poem> | null>(null)
  const [translations, setTranslations] = useState<TranslationsMap>({})
  const [langTabs, setLangTabs] = useState<string[]>([]) // dynamic language tabs
  const [activeTab, setActiveTab] = useState<string>('main')
  const previewAudio = (
    activeTab === 'main' ? editingPoem?.audio_url : translations[activeTab]?.audio_url
  )?.trim()
  const [uploadingAudio, setUploadingAudio] = useState(false)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const editor = useEditor(modalOpen, poems, true)
  const supabase = createClient()

  const loadPoems = useCallback(async () => {
    try {
      const [poemsRes, langsRes] = await Promise.all([
        supabase.from('poems').select('*').order('display_order', { ascending: true }),
        supabase.from('languages').select('code, name').order('created_at', { ascending: true }),
      ])

      if (poemsRes.data) setPoems(poemsRes.data)
      if (poemsRes.error) setMessage({ type: 'error', text: poemsRes.error.message })

      if (langsRes.data && langsRes.data.length > 0) {
        setDbLanguages(langsRes.data)
      } else {
        setDbLanguages(FALLBACK_LANGUAGES)
      }
    } catch (err) {
      console.error('Failed to load poems:', err)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    queueMicrotask(loadPoems)
  }, [loadPoems])

  const handleOpenAdd = () => {
    setEditingPoem({
      published: false,
      title: '',
      slug: '',
      language: 'ne',
      first_line: '',
      full_poem: '',
      audio_url: '',
      display_order: poems.length + 1,
    })
    setTranslations({})
    setLangTabs([])
    setActiveTab('main')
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

  const handleOpenEdit = (poem: Poem) => {
    setEditingPoem(poem)
    const rawTr =
      (poem.translations as Record<
        string,
        { title?: string; content?: string; full_poem?: string; audio_url?: string }
      >) || {}
    const loadedTranslations: TranslationsMap = {}
    const loadedLangTabs: string[] = []
    Object.entries(rawTr).forEach(([lang, val]) => {
      loadedTranslations[lang] = {
        ...val,
        title: val.title || '',
        content: val.content || val.full_poem || '',
        audio_url: val.audio_url || '',
      }
      loadedLangTabs.push(lang)
    })
    setTranslations(loadedTranslations)
    setLangTabs(loadedLangTabs)
    setActiveTab('main')
    editor.mark(false)
    setModalOpen(true)
  }

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('edit')
    const match = poems.find((item) => item.id === id)
    if (match) {
      window.history.replaceState(null, '', window.location.pathname)
      queueMicrotask(() => handleOpenEdit(match))
    }
  })
  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete poem "${title}"?`)) return
    try {
      const { error } = await supabase.from('poems').delete().eq('id', id)
      if (error) throw error
      await revalidateWebsite(['/', '/poetry'])
      setMessage({ type: 'success', text: `Deleted "${title}"` })
      loadPoems()
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Delete failed' })
    }
  }

  const handleMoveOrder = async (poem: Poem, direction: 'up' | 'down') => {
    const idx = poems.findIndex((p) => p.id === poem.id)
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1
    if (swapIdx < 0 || swapIdx >= poems.length) return

    const swapPoem = poems[swapIdx]
    try {
      await Promise.all([
        supabase
          .from('poems')
          .update({ display_order: swapPoem.display_order })
          .eq('id', poem.id)
          .throwOnError(),
        supabase
          .from('poems')
          .update({ display_order: poem.display_order })
          .eq('id', swapPoem.id)
          .throwOnError(),
      ])
      await revalidateWebsite(['/', '/poetry'])
      loadPoems()
    } catch (err) {
      console.error('Reorder error:', err)
      setMessage({ type: 'error', text: 'Order could not be saved.' })
    }
  }

  const handleToggleFeatured = async (poem: Poem) => {
    try {
      if (poem.homepage_featured) {
        const { error } = await supabase.from('poems').update({ homepage_featured: false }).eq('id', poem.id)
        if (error) throw error
        setMessage({ type: 'success', text: `Unfeatured "${poem.title}"` })
      } else {
        const { error } = await supabase.from('poems').update({ homepage_featured: true }).eq('id', poem.id)
        if (error) throw error
        setMessage({ type: 'success', text: `Set "${poem.title}" as Homepage Featured Verse!` })
      }
      await revalidateWebsite(['/', '/poetry'])
      loadPoems()
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      console.error('Featured error:', err)
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update featured verse',
      })
    }
  }

  const handleAddLanguageCode = (code: string) => {
    if (!code || langTabs.includes(code) || code === (editingPoem?.language || '')) return
    editor.mark(true)
    setLangTabs((prev) => [...prev, code])
    setTranslations((prev) => ({ ...prev, [code]: emptyTranslation() }))
    setActiveTab(code)
  }

  const handleRemoveLanguageTab = (code: string) => {
    editor.mark(true)
    setLangTabs((prev) => prev.filter((l) => l !== code))
    setTranslations((prev) => {
      const next = { ...prev }
      delete next[code]
      return next
    })
    if (activeTab === code) setActiveTab('main')
  }

  const handleAudioUpload = async (file: File, targetKey: string) => {
    editor.mark(true)
    setUploadingAudio(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('folder', CLOUDINARY_FOLDERS.poetryAudio)

      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (!res.ok || !data.url) throw new Error(data.error || 'Upload failed')

      if (targetKey === 'main') {
        setEditingPoem((prev) => (prev ? { ...prev, audio_url: data.url } : null))
      } else {
        setTranslations((prev) => ({
          ...prev,
          [targetKey]: { ...prev[targetKey], audio_url: data.url },
        }))
      }
      setMessage({ type: 'success', text: 'Upload complete. Preview the recording and save the poem.' })
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Upload failed' })
    } finally {
      setUploadingAudio(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingPoem || uploadingAudio || saving) return
    setSaving(true)

    const slug =
      editingPoem.slug ||
      editingPoem.title
        ?.toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
        .replace(/(^-|-$)/g, '') ||
      'poem'

    try {
      if (!editingPoem.title?.trim() || !editingPoem.full_poem?.trim())
        throw Error('Enter a title and poem in the original language.')
      const cleanTranslations: Record<string, TranslationData> = {}
      Object.entries(translations).forEach(([lang, val]) => {
        if (val.title || val.content || val.audio_url) {
          cleanTranslations[lang] = val
        }
      })

      if (!/^[\p{L}\p{N}\p{M}_-]+$/u.test(slug))
        throw Error('Use letters, digits, hyphens or underscores for the slug')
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

      await revalidateWebsite(['/', '/poetry'])
      setMessage({ type: 'success', text: 'Poem saved!' })
      setModalOpen(false)
      setEditingPoem(null)
      loadPoems()
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Failed to save poem' })
    } finally {
      setSaving(false)
    }
  }

  // Helper to get language label
  function getLangLabel(code: string): string {
    const lang = dbLanguages.find((l) => l.code === code)
    if (lang) return lang.name.split(' ')[0]
    return code.toUpperCase()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-neutral-100 flex items-center gap-2.5">
            <Feather className="h-6 w-6 text-amber-400 shrink-0" />
            Poetry
          </h1>
          <p className="mt-1 text-sm text-neutral-400">Poems, ghazals, and multilingual recitations.</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-medium text-neutral-950 hover:bg-amber-400 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>New Poem</span>
        </button>
      </div>

      {/* Message */}
      {editor.controls}
      {message && (
        <div
          className={`flex items-center gap-2 rounded-lg p-3 text-sm ${
            message.type === 'success'
              ? 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-300'
              : 'border border-red-500/20 bg-red-500/10 text-red-300'
          }`}
        >
          {message.type === 'success' ? (
            <Check className="h-4 w-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Poem List */}
      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : poems.length === 0 ? (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-12 text-center">
          <p className="text-neutral-400">No poems yet.</p>
          <button
            onClick={handleOpenAdd}
            className="mt-4 inline-flex items-center gap-2 text-sm text-amber-400 hover:underline"
          >
            <Plus className="h-4 w-4" /> Compose your first poem
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {poems.map((poem, idx) => {
            const tr = (poem.translations as Record<string, unknown>) || {}
            const langCount = Object.keys(tr).length

            return (
              <div
                hidden={!editor.matches(poem)}
                key={poem.id}
                className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-900/50 p-3 sm:p-4 hover:bg-neutral-900 transition-colors"
              >
                {/* Order Controls */}
                <div className="flex flex-col items-center gap-0.5 shrink-0">
                  <button
                    onClick={() => handleMoveOrder(poem, 'up')}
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
                    onClick={() => handleMoveOrder(poem, 'down')}
                    disabled={idx === poems.length - 1}
                    className="p-0.5 text-neutral-600 hover:text-amber-400 disabled:opacity-20 transition-colors cursor-pointer"
                    title="Move down"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Main Info */}
                <small className="publication">{poem.published === false ? 'Draft' : 'Published'}</small>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-100 truncate">{poem.title}</p>
                  {poem.first_line && (
                    <p className="text-xs text-neutral-500 truncate mt-0.5">{poem.first_line}</p>
                  )}
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="rounded bg-neutral-800/60 px-1.5 py-0.5 text-[10px] text-neutral-400 uppercase font-mono">
                      {poem.language}
                    </span>
                    {poem.audio_url && (
                      <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded text-[10px]">
                        <Volume2 className="h-2.5 w-2.5" /> Audio
                      </span>
                    )}
                    {langCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded text-[10px] font-mono">
                        <Languages className="h-2.5 w-2.5" /> +{langCount}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleFeatured(poem)}
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium transition-all ${
                      poem.homepage_featured
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                        : 'text-neutral-500 hover:text-neutral-300 hover:bg-neutral-800'
                    }`}
                    title={
                      poem.homepage_featured
                        ? 'Currently Featured on Homepage (Click to toggle)'
                        : 'Set as Featured Homepage Verse'
                    }
                  >
                    <Star
                      className={`h-3.5 w-3.5 ${poem.homepage_featured ? 'fill-amber-400 text-amber-400' : ''}`}
                    />
                    <span className="hidden sm:inline">{poem.homepage_featured ? 'Home Verse' : 'Home'}</span>
                  </button>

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
              </div>
            )
          })}
        </div>
      )}

      {/* Modal */}
      {modalOpen && editingPoem && (
        <EditorDialog
          label="Poetry editor"
          close={() => {
            if (editor.discard()) setModalOpen(false)
          }}
        >
          <div className="min-h-full flex items-start justify-center py-4 pb-36 sm:py-8">
            <div className="relative w-full max-w-2xl rounded-xl border border-neutral-800 bg-neutral-900 shadow-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-neutral-800 px-5 py-4">
                <h2 className="text-base font-semibold text-neutral-100 flex items-center gap-2">
                  <Feather className="h-4 w-4 text-amber-400" />
                  <span>{editingPoem.id ? 'Edit Poem' : 'New Poem'}</span>
                </h2>
                <button
                  aria-label="Close editor"
                  onClick={() => {
                    if (editor.discard()) setModalOpen(false)
                  }}
                  className="rounded p-1.5 text-neutral-400 hover:text-neutral-200 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Language Tabs */}
              <div className="flex flex-wrap gap-1 px-5 pt-4 pb-2 border-b border-neutral-800">
                <button
                  type="button"
                  onClick={() => setActiveTab('main')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    activeTab === 'main'
                      ? 'bg-amber-500 text-neutral-950'
                      : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200'
                  }`}
                >
                  Primary ({getLangLabel(editingPoem.language || 'ne')})
                </button>

                {langTabs.map((lang) => (
                  <div key={lang} className="relative group/tab">
                    <button
                      type="button"
                      onClick={() => setActiveTab(lang)}
                      className={`pl-3 pr-7 py-1.5 text-xs font-medium rounded-md flex items-center gap-1 transition-colors ${
                        activeTab === lang
                          ? 'bg-amber-500 text-neutral-950'
                          : 'text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200'
                      }`}
                    >
                      <Languages className="h-3 w-3" />
                      <span>{getLangLabel(lang)}</span>
                      {translations[lang]?.content ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 ml-0.5" />
                      ) : null}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveLanguageTab(lang)}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 text-neutral-600 hover:text-red-400 transition-colors"
                      title={`Remove ${lang} translation`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}

                {/* Add Language Dropdown */}
                {(() => {
                  const availableNewLanguages = dbLanguages.filter(
                    (l) => l.code !== editingPoem.language && !langTabs.includes(l.code),
                  )
                  if (availableNewLanguages.length === 0) return null
                  return (
                    <div className="relative inline-flex items-center">
                      <select
                        value=""
                        onChange={(e) => {
                          const code = e.target.value
                          if (code) handleAddLanguageCode(code)
                        }}
                        className="appearance-none rounded-md border border-dashed border-neutral-700 bg-neutral-950/80 pl-2.5 pr-7 py-1 text-xs text-neutral-300 hover:border-amber-500/60 hover:text-amber-400 cursor-pointer focus:border-amber-500 focus:outline-none transition-colors"
                      >
                        <option value="" disabled>
                          + Add Translation...
                        </option>
                        {availableNewLanguages.map((l) => (
                          <option key={l.code} value={l.code}>
                            {l.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2 h-3 w-3 text-neutral-500" />
                    </div>
                  )
                })()}
              </div>

              <form onChange={() => editor.mark(true)} onSubmit={handleSave} className="px-5 py-5 space-y-5">
                {message?.type === 'error' && (
                  <p role="alert" className="text-red-300">
                    {message.text}
                  </p>
                )}
                <label className="publish">
                  <input
                    type="checkbox"
                    checked={editingPoem.published !== false}
                    onChange={(e) => setEditingPoem({ ...editingPoem, published: e.target.checked })}
                  />{' '}
                  Published on save
                </label>
                {activeTab === 'main' ? (
                  <>
                    {/* Featured on Homepage Toggle */}
                    <div className="rounded-lg border border-neutral-800 bg-neutral-950/60 p-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={!!editingPoem.homepage_featured}
                          onChange={(e) =>
                            setEditingPoem({ ...editingPoem, homepage_featured: e.target.checked })
                          }
                          className="h-4 w-4 rounded border-neutral-700 bg-neutral-900 text-amber-500 focus:ring-amber-500/40"
                        />
                        <div className="flex-1">
                          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-200 flex items-center gap-1.5">
                            <Star
                              className={`h-3.5 w-3.5 ${editingPoem.homepage_featured ? 'fill-amber-400 text-amber-400' : 'text-neutral-500'}`}
                            />
                            Feature as Homepage Verse
                          </span>
                          <p className="text-[11px] text-neutral-500 mt-0.5">
                            The homepage shows three published poems, with selected poems first in display order.
                          </p>
                        </div>
                      </label>
                    </div>

                    {/* Title + Slug */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="poetry-1"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                        >
                          Title
                        </label>
                        <input
                          id="poetry-1"
                          type="text"
                          required
                          value={editingPoem.title || ''}
                          onChange={(e) => setEditingPoem({ ...editingPoem, title: e.target.value })}
                          className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                          placeholder="मनाहारी / Lines in Transit"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="poetry-2"
                          className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                        >
                          Slug{' '}
                          <span className="text-neutral-600 normal-case font-normal">(auto if blank)</span>
                        </label>
                        <input
                          id="poetry-2"
                          type="text"
                          value={editingPoem.slug || ''}
                          onChange={(e) => setEditingPoem({ ...editingPoem, slug: e.target.value })}
                          className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 font-mono focus:border-amber-500 focus:outline-none"
                          placeholder="manahari"
                        />
                      </div>
                    </div>

                    {/* Language + Type */}
                    <div>
                      <label
                        htmlFor="poetry-3"
                        className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                      >
                        Original Language
                      </label>
                      <select
                        id="poetry-3"
                        value={editingPoem.language || 'ne'}
                        onChange={(e) => setEditingPoem({ ...editingPoem, language: e.target.value })}
                        className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                      >
                        {dbLanguages.map((opt) => (
                          <option key={opt.code} value={opt.code}>
                            {opt.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* First Line */}
                    <div>
                      <label
                        htmlFor="poetry-4"
                        className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                      >
                        First Line / Excerpt
                      </label>
                      <input
                        id="poetry-4"
                        type="text"
                        value={editingPoem.first_line || ''}
                        onChange={(e) => setEditingPoem({ ...editingPoem, first_line: e.target.value })}
                        className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                        placeholder="घरको छाना, मा बाच्छेको आवाज़…"
                      />
                    </div>

                    {/* Full Poem */}
                    <div>
                      <label
                        htmlFor="poetry-5"
                        className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                      >
                        Full Poem{' '}
                        <span className="text-neutral-600 normal-case font-normal">
                          (blank line between stanzas)
                        </span>
                      </label>
                      <textarea
                        id="poetry-5"
                        rows={9}
                        required
                        value={editingPoem.full_poem || ''}
                        onChange={(e) => setEditingPoem({ ...editingPoem, full_poem: e.target.value })}
                        className="w-full font-serif leading-relaxed rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none resize-y"
                        placeholder="कविताको मूल पाठ…"
                      />
                    </div>

                    <label className="block text-sm">
                      Written in
                      <input
                        className="block w-full border border-neutral-700 p-2 mt-2"
                        value={editingPoem.written_location || ''}
                        onChange={(e) => setEditingPoem({ ...editingPoem, written_location: e.target.value })}
                      />
                    </label>
                    <label className="block text-sm">
                      Date written
                      <input
                        className="block w-full border border-neutral-700 p-2 mt-2"
                        value={editingPoem.written_at || ''}
                        onChange={(e) => setEditingPoem({ ...editingPoem, written_at: e.target.value })}
                      />
                    </label>
                    <ImageUploader
                      label="Cover for sharing"
                      folder={CLOUDINARY_FOLDERS.poetryCovers}
                      value={editingPoem.cover_image}
                      onChange={(url) => {
                        editor.mark(true)
                        setEditingPoem({ ...editingPoem, cover_image: url })
                      }}
                    />
                    {/* Audio */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center gap-1.5">
                        <Volume2 className="h-3.5 w-3.5 text-amber-400" />
                        <span>Spoken Voice Recitation</span>
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={editingPoem.audio_url || ''}
                          onChange={(e) => setEditingPoem({ ...editingPoem, audio_url: e.target.value })}
                          className="flex-1 rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-xs text-neutral-100 focus:border-amber-500 focus:outline-none font-mono"
                          placeholder="https://… or paste URL"
                        />
                        <label className="inline-flex items-center gap-1 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-700 cursor-pointer transition-colors">
                          {uploadingAudio ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="audio/*"
                            disabled={uploadingAudio}
                            className="sr-only"
                            onChange={(e) => {
                              const f = e.target.files?.[0]
                              if (f) handleAudioUpload(f, 'main')
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Language Translation Tab */
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-neutral-200 flex items-center gap-1.5">
                        <Languages className="h-4 w-4 text-amber-400" />
                        {getLangLabel(activeTab)} Translation
                      </h3>
                    </div>

                    <div>
                      <label
                        htmlFor="poetry-6"
                        className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                      >
                        Translated Title
                      </label>
                      <input
                        id="poetry-6"
                        type="text"
                        value={translations[activeTab]?.title || ''}
                        onChange={(e) =>
                          setTranslations({
                            ...translations,
                            [activeTab]: { ...translations[activeTab], title: e.target.value },
                          })
                        }
                        className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                        placeholder={`Title in ${getLangLabel(activeTab)}…`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="poetry-7"
                        className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                      >
                        Translated Poem Content
                      </label>
                      <textarea
                        id="poetry-7"
                        rows={9}
                        value={translations[activeTab]?.content || ''}
                        onChange={(e) =>
                          setTranslations({
                            ...translations,
                            [activeTab]: { ...translations[activeTab], content: e.target.value },
                          })
                        }
                        className="w-full font-serif leading-relaxed rounded-lg border border-neutral-700 bg-neutral-900 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none resize-y"
                        placeholder={`Poem in ${getLangLabel(activeTab)}…`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center gap-1.5">
                        <Volume2 className="h-3.5 w-3.5 text-amber-400" />
                        <span>Recitation in {getLangLabel(activeTab)}</span>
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
                          placeholder="https://… or paste URL"
                        />
                        <label className="inline-flex items-center gap-1 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs text-neutral-200 hover:bg-neutral-700 cursor-pointer transition-colors">
                          {uploadingAudio ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="audio/*"
                            disabled={uploadingAudio}
                            className="sr-only"
                            onChange={(e) => {
                              const f = e.target.files?.[0]
                              if (f) handleAudioUpload(f, activeTab)
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {previewAudio && (
                  <audio
                    aria-label="Preview recitation"
                    key={previewAudio}
                    controls
                    preload="metadata"
                    className="w-full"
                    src={previewAudio}
                  />
                )}
                {/* Actions */}
                <div className="flex justify-end gap-3 pt-3 border-t border-neutral-800">
                  <button
                    type="button"
                    onClick={() => {
                      if (editor.discard()) setModalOpen(false)
                    }}
                    className="rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm font-medium text-neutral-300 hover:bg-neutral-700 cursor-pointer transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving || uploadingAudio}
                    className="flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2 text-sm font-medium text-neutral-950 hover:bg-amber-400 disabled:opacity-50 cursor-pointer transition-colors"
                  >
                    {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>Save Poem</span>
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
