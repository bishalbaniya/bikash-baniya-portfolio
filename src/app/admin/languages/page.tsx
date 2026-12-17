'use client'

import { EditorDialog, useEditor } from '@/components/admin/Editing'
import React, { useState, useEffect, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { revalidateWebsite } from '@/app/actions/revalidate'
import { Plus, Edit2, Trash2, Loader2, Check, AlertCircle, X, Languages } from 'lucide-react'
import type { Language } from '@/lib/types/database'

export default function AdminLanguagesPage() {
  const [languages, setLanguages] = useState<Language[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingLanguage, setEditingLanguage] = useState<Partial<Language> | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const editor = useEditor(modalOpen, languages, false)
  const supabase = createClient()

  const loadLanguages = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('languages')
        .select('*')
        .order('created_at', { ascending: true })
      if (data) setLanguages(data)
      if (error) throw error
    } catch (reason) {
      const err = reason instanceof Error ? reason : Error('Could not load languages')
      setMessage({ type: 'error', text: err.message })
      console.error('Failed to load languages:', err.message)
      if (err.message?.includes('relation "public.languages" does not exist')) {
        setMessage({
          type: 'error',
          text: 'Languages table does not exist. Please run the SQL migration in Supabase.',
        })
      }
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    queueMicrotask(loadLanguages)
  }, [loadLanguages])

  const handleOpenAdd = () => {
    setEditingLanguage({
      code: '',
      name: '',
    })
    editor.mark(false)
    setModalOpen(true)
  }

  const handleOpenEdit = (lang: Language) => {
    setEditingLanguage(lang)
    editor.mark(false)
    setModalOpen(true)
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete language "${name}"? This might break poems using this language code.`)) return
    try {
      const { error } = await supabase.from('languages').delete().eq('id', id)
      if (error) throw error
      await revalidateWebsite(['/', '/poetry'])
      setMessage({ type: 'success', text: `Deleted "${name}"` })
      queueMicrotask(loadLanguages)
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Delete failed' })
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingLanguage) return
    setSaving(true)

    try {
      if (
        !editingLanguage.name?.trim() ||
        !editingLanguage.code ||
        !/^[a-z]{2,8}(-[a-z]{2,8})*$/.test(editingLanguage.code)
      )
        throw Error('Enter a language name and a valid code.')
      const payload = {
        code: editingLanguage.code,
        name: editingLanguage.name,
      }

      let error
      if (editingLanguage.id) {
        const res = await supabase.from('languages').update(payload).eq('id', editingLanguage.id)
        error = res.error
      } else {
        const res = await supabase.from('languages').insert([payload])
        error = res.error
      }

      if (error) throw error

      await revalidateWebsite(['/', '/poetry'])
      setMessage({ type: 'success', text: 'Language saved!' })
      setModalOpen(false)
      setEditingLanguage(null)
      queueMicrotask(loadLanguages)
      setTimeout(() => setMessage(null), 3000)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Failed to save language' })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-neutral-100 flex items-center gap-2.5">
            <Languages className="h-6 w-6 text-amber-400 shrink-0" />
            Languages
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Manage available languages for poems and translations.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-medium text-neutral-950 hover:bg-amber-400 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>New Language</span>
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

      {/* Language List */}
      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : languages.length === 0 ? (
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-12 text-center">
          <p className="text-neutral-400">No languages found.</p>
          <button
            onClick={handleOpenAdd}
            className="mt-4 inline-flex items-center gap-2 text-sm text-amber-400 hover:underline cursor-pointer"
          >
            <Plus className="h-4 w-4" /> Add your first language
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {languages.map((lang) => (
            <div
              hidden={!editor.matches(lang)}
              key={lang.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4 hover:bg-neutral-900 transition-colors"
            >
              <div className="flex flex-col min-w-0">
                <p className="text-sm font-medium text-neutral-100 truncate">{lang.name}</p>
                <p className="text-xs text-neutral-500 font-mono mt-0.5">{lang.code}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => handleOpenEdit(lang)}
                  className="rounded p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-amber-300 transition-colors cursor-pointer"
                  title="Edit"
                >
                  <Edit2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(lang.id, lang.name)}
                  className="rounded p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-red-400 transition-colors cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && editingLanguage && (
        <EditorDialog
          label="Languages editor"
          close={() => {
            if (editor.discard()) setModalOpen(false)
          }}
        >
          <div className="min-h-full flex items-start justify-center py-4 pb-36 sm:py-8">
            <div className="relative w-full max-w-md rounded-xl border border-neutral-800 bg-neutral-900 shadow-2xl">
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-neutral-800 px-5 py-4">
                <h2 className="text-base font-semibold text-neutral-100 flex items-center gap-2">
                  <Languages className="h-4 w-4 text-amber-400" />
                  <span>{editingLanguage.id ? 'Edit Language' : 'New Language'}</span>
                </h2>
                <button
                  aria-label="Close editor"
                  onClick={() => {
                    if (editor.discard()) setModalOpen(false)
                  }}
                  className="rounded p-1.5 text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onChange={() => editor.mark(true)} onSubmit={handleSave} className="px-5 py-5 space-y-4">
                {message?.type === 'error' && (
                  <p role="alert" className="text-red-300">
                    {message.text}
                  </p>
                )}
                <div>
                  <label
                    htmlFor="languages-1"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                  >
                    Language Code
                  </label>
                  <input
                    id="languages-1"
                    type="text"
                    required
                    value={editingLanguage.code || ''}
                    onChange={(e) =>
                      setEditingLanguage({
                        ...editingLanguage,
                        code: e.target.value.toLowerCase().replace(/[^a-z-]/g, ''),
                      })
                    }
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 font-mono focus:border-amber-500 focus:outline-none"
                    placeholder="en / ne / hi"
                  />
                  <p className="mt-1.5 text-[10px] text-neutral-500">
                    Lowercase letters only. E.g., en for English.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="languages-2"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5"
                  >
                    Language Name
                  </label>
                  <input
                    id="languages-2"
                    type="text"
                    required
                    value={editingLanguage.name || ''}
                    onChange={(e) => setEditingLanguage({ ...editingLanguage, name: e.target.value })}
                    className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                    placeholder="English / Nepali (नेपाली)"
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-neutral-800">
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
                    disabled={saving}
                    className="flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2 text-sm font-medium text-neutral-950 hover:bg-amber-400 disabled:opacity-50 cursor-pointer transition-colors"
                  >
                    {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>Save Language</span>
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
