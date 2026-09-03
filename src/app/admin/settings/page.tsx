'use client'

import React, { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { revalidateWebsite } from '@/app/actions/revalidate'
import {
  Sliders,
  Music,
  Upload,
  Volume2,
  Loader2,
  Check,
  AlertCircle,
  Save,
  Globe,
  Mail,
  BookOpen,
} from 'lucide-react'
import type { SiteSettings } from '@/lib/queries/settings'
import { CLOUDINARY_FOLDERS } from '@/lib/cloudinary-constants'
import { ImageUploader } from '@/components/admin/ImageUploader'

export default function AdminSettingsPage() {
  const [initialSettings, setInitialSettings] = useState<Partial<SiteSettings>>({
    site_title: '',
    site_description: '',
    favicon_url: '',
    background_music_url: '',
    default_music_volume: 0.25,
    contact_email: '',
    epilogue_label: 'Epilogue',
    epilogue_quote: 'Every page turned is a road travelled; every road travelled becomes a verse.',
    epilogue_author: 'Bikash Baniya',
  })
  const [settings, setSettings] = useState<Partial<SiteSettings>>({
    site_title: '',
    site_description: '',
    favicon_url: '',
    background_music_url: '',
    default_music_volume: 0.25,
    contact_email: '',
    epilogue_label: 'Epilogue',
    epilogue_quote: 'Every page turned is a road travelled; every road travelled becomes a verse.',
    epilogue_author: 'Bikash Baniya',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingAudio, setUploadingAudio] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const supabase = createClient()

  const [lastMusicUrl, setLastMusicUrl] = useState<string>('https://res.cloudinary.com/ereqj4va/video/upload/v1788409709/bikash-audio/calm-journal.mp3')

  const isDirty =
    (settings.site_title || '') !== (initialSettings.site_title || '') ||
    (settings.site_description || '') !== (initialSettings.site_description || '') ||
    (settings.favicon_url || '') !== (initialSettings.favicon_url || '') ||
    (settings.background_music_url || '') !== (initialSettings.background_music_url || '') ||
    Number(settings.default_music_volume ?? 0.25) !== Number(initialSettings.default_music_volume ?? 0.25) ||
    (settings.contact_email || '') !== (initialSettings.contact_email || '') ||
    (settings.epilogue_label || '') !== (initialSettings.epilogue_label || '') ||
    (settings.epilogue_quote || '') !== (initialSettings.epilogue_quote || '') ||
    (settings.epilogue_author || '') !== (initialSettings.epilogue_author || '')

  useEffect(() => {
    async function loadSettings() {
      try {
        const [settingsRes, profileRes] = await Promise.all([
          supabase.from('site_settings').select('*').limit(1).maybeSingle(),
          supabase.from('profile').select('social_links').eq('id', 1).maybeSingle(),
        ])

        const meta =
          profileRes.data?.social_links &&
          typeof profileRes.data.social_links === 'object' &&
          !Array.isArray(profileRes.data.social_links)
            ? (profileRes.data.social_links as Record<string, string>)
            : {}

        const currentFaviconUrl =
          (settingsRes.data as Record<string, string> | null)?.favicon_url ||
          meta.favicon_url ||
          meta.logo_url ||
          ''

        const currentEpilogueLabel = meta.epilogue_label || 'Epilogue'
        const currentEpilogueQuote =
          meta.epilogue_quote || 'Every page turned is a road travelled; every road travelled becomes a verse.'
        const currentEpilogueAuthor = meta.epilogue_author || 'Bikash Baniya'

        const merged: Partial<SiteSettings> = {
          ...settingsRes.data,
          favicon_url: currentFaviconUrl,
          epilogue_label: currentEpilogueLabel,
          epilogue_quote: currentEpilogueQuote,
          epilogue_author: currentEpilogueAuthor,
        }

        setSettings(merged)
        setInitialSettings(merged)

        if (
          settingsRes.data?.background_music_url &&
          settingsRes.data.background_music_url !== 'none' &&
          settingsRes.data.background_music_url !== 'disabled'
        ) {
          setLastMusicUrl(settingsRes.data.background_music_url)
        }
      } catch (err) {
        console.error('Failed to load settings:', err)
      } finally {
        setLoading(false)
      }
    }
    loadSettings()
  }, [supabase])

  const handleAudioUpload = async (file: File) => {
    setUploadingAudio(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('folder', CLOUDINARY_FOLDERS.music || 'bikash-website/music')

      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (!res.ok || !data.url) throw new Error(data.error || 'Upload failed')

      setSettings((prev) => ({ ...prev, background_music_url: data.url }))
      setMessage({ type: 'success', text: 'Audio uploaded successfully!' })
      setTimeout(() => setMessage(null), 3500)
    } catch (err: unknown) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Upload failed' })
    } finally {
      setUploadingAudio(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)

    try {
      const { data: existing } = await supabase
        .from('site_settings')
        .select('id')
        .limit(1)
        .maybeSingle()

      const payload: Record<string, unknown> = {
        updated_at: new Date().toISOString(),
      }

      if (settings.site_title !== initialSettings.site_title) payload.site_title = settings.site_title || null
      if (settings.site_description !== initialSettings.site_description) payload.site_description = settings.site_description || null
      if (settings.background_music_url !== initialSettings.background_music_url) payload.background_music_url = settings.background_music_url || null
      if (settings.default_music_volume !== initialSettings.default_music_volume) payload.default_music_volume = settings.default_music_volume ?? 0.25
      if (settings.contact_email !== initialSettings.contact_email) payload.contact_email = settings.contact_email || null

      let error
      if (existing?.id) {
        const res = await supabase
          .from('site_settings')
          .update(payload)
          .eq('id', existing.id)
        error = res.error
      } else {
        const res = await supabase.from('site_settings').insert([payload])
        error = res.error
      }

      if (error) throw error

      const faviconChanged = settings.favicon_url !== initialSettings.favicon_url
      const epilogueChanged =
        settings.epilogue_label !== initialSettings.epilogue_label ||
        settings.epilogue_quote !== initialSettings.epilogue_quote ||
        settings.epilogue_author !== initialSettings.epilogue_author

      if (faviconChanged || epilogueChanged) {
        if (
          faviconChanged &&
          initialSettings.favicon_url &&
          initialSettings.favicon_url.includes('cloudinary.com')
        ) {
          fetch('/api/upload', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: initialSettings.favicon_url }),
          }).catch((err) => console.warn('Old favicon deletion note:', err))
        }

        try {
          const { data: profile } = await supabase.from('profile').select('social_links').eq('id', 1).maybeSingle()
          const currentMeta =
            profile?.social_links && typeof profile.social_links === 'object' && !Array.isArray(profile.social_links)
              ? (profile.social_links as Record<string, unknown>)
              : {}

          await supabase
            .from('profile')
            .update({
              social_links: {
                ...currentMeta,
                ...(faviconChanged ? { favicon_url: settings.favicon_url || null, logo_url: null } : {}),
                epilogue_label: settings.epilogue_label || 'Epilogue',
                epilogue_quote:
                  settings.epilogue_quote ||
                  'Every page turned is a road travelled; every road travelled becomes a verse.',
                epilogue_author: settings.epilogue_author || 'Bikash Baniya',
              },
            })
            .eq('id', 1)
        } catch (profileErr) {
          console.warn('Profile meta save warning:', profileErr)
        }
      }

      await revalidateWebsite()

      setInitialSettings({ ...settings })
      setMessage({ type: 'success', text: 'Settings updated successfully!' })
      setTimeout(() => setMessage(null), 4000)
    } catch (err: unknown) {
      console.error('Failed to save settings:', err)
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save changes',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setSettings({ ...initialSettings })
    setMessage(null)
  }

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-medium tracking-tight text-neutral-100 flex items-center gap-2.5">
          <Sliders className="h-7 w-7 text-amber-400" />
          Atmosphere &amp; Site Settings
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          Control the ambient background music soundscape, site identity, and global defaults.
        </p>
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
            <Check className="h-4 w-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Atmosphere & Ambient Audio */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
            <div className="flex items-center gap-2.5">
              <Music className="h-5 w-5 text-amber-400 shrink-0" />
              <div>
                <h2 className="text-base font-semibold text-neutral-100">Ambient Background Music</h2>
                <p className="text-xs text-neutral-400">
                  Soundscape soundtrack played softly across the website. Automatically ducks when poems are read.
                </p>
              </div>
            </div>

            {/* Toggle ON/OFF Switch */}
            {(() => {
              const isMusicEnabled =
                Boolean(settings.background_music_url) &&
                settings.background_music_url !== 'none' &&
                settings.background_music_url !== 'disabled' &&
                settings.background_music_url !== ''

              return (
                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      isMusicEnabled ? 'text-emerald-400' : 'text-neutral-500'
                    }`}
                  >
                    {isMusicEnabled ? 'Enabled' : 'Turned Off'}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isMusicEnabled}
                    onClick={() => {
                      if (isMusicEnabled) {
                        if (settings.background_music_url && settings.background_music_url !== 'none') {
                          setLastMusicUrl(settings.background_music_url)
                        }
                        setSettings({ ...settings, background_music_url: 'none' })
                      } else {
                        setSettings({
                          ...settings,
                          background_music_url: lastMusicUrl || 'https://res.cloudinary.com/ereqj4va/video/upload/v1788409709/bikash-audio/calm-journal.mp3',
                        })
                      }
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      isMusicEnabled ? 'bg-amber-500' : 'bg-neutral-800'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                        isMusicEnabled ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              )
            })()}
          </div>

          {settings.background_music_url === 'none' ||
          settings.background_music_url === 'disabled' ||
          !settings.background_music_url ? (
            <div className="rounded-lg border border-neutral-800 bg-neutral-950/60 p-4 text-xs text-neutral-400 flex items-center gap-2.5">
              <AlertCircle className="h-4 w-4 text-amber-400/80 shrink-0" />
              <span>
                Ambient background music is currently <strong>turned off</strong>. The soundtrack and the floating audio button are completely removed from the entire website.
              </span>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5 text-amber-400" />
                  <span>Audio File URL</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={settings.background_music_url || ''}
                    onChange={(e) =>
                      setSettings({ ...settings, background_music_url: e.target.value })
                    }
                    className="flex-1 rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 font-mono focus:border-amber-500 focus:outline-none"
                    placeholder="https://res.cloudinary.com/... or /audio/ambient-calm.mp3"
                  />
                  <label className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2 text-xs font-medium text-neutral-200 hover:bg-neutral-700 cursor-pointer transition-colors shrink-0">
                    {uploadingAudio ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    <span>Upload Audio</span>
                    <input
                      type="file"
                      accept="audio/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0]
                        if (f) handleAudioUpload(f)
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Default Volume Slider */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Default Ambience Volume
                  </label>
                  <span className="font-mono text-xs text-amber-400">
                    {Math.round((settings.default_music_volume ?? 0.25) * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="1"
                  step="0.05"
                  value={settings.default_music_volume ?? 0.25}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      default_music_volume: parseFloat(e.target.value),
                    })
                  }
                  className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <p className="mt-1 text-[11px] text-neutral-500">
                  Recommended between 20% – 35% for a subtle, quiet background feel.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Global Identity & Metadata */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 space-y-6">
          <div className="flex items-center gap-2 border-b border-neutral-800 pb-4">
            <Globe className="h-5 w-5 text-amber-400" />
            <h2 className="text-base font-semibold text-neutral-100">Site Identity &amp; SEO</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Site Title
              </label>
              <input
                type="text"
                value={settings.site_title || ''}
                onChange={(e) => setSettings({ ...settings, site_title: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="Bikash Baniya · Journey, Poems & Memories"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Site Meta Description
              </label>
              <textarea
                rows={3}
                value={settings.site_description || ''}
                onChange={(e) =>
                  setSettings({ ...settings, site_description: e.target.value })
                }
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="A quiet digital memory archive, poetry collection, and personal journey of Bikash Baniya."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-amber-400" />
                <span>Site Contact Email</span>
              </label>
              <input
                type="email"
                value={settings.contact_email || ''}
                onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="hello@bikashbaniya.com"
              />
            </div>

            {/* Browser Tab Icon (Favicon) */}
            <div className="pt-4 border-t border-neutral-800/80 space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-amber-400" />
                <span>Browser Tab Icon (Favicon)</span>
              </label>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Upload your custom icon to appear in the browser tab. Leave empty to use the default Devanagari{' '}
                <span className="font-serif font-medium text-neutral-200">"बि"</span> monogram.
              </p>
              <div className="pt-1 max-w-[200px]">
                <ImageUploader
                  label=""
                  value={settings.favicon_url}
                  onChange={(url) => setSettings({ ...settings, favicon_url: url })}
                  onRemove={() => setSettings({ ...settings, favicon_url: '' })}
                  folder="bikash-website/branding"
                  aspectRatio="square"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Homepage Epilogue & Closing Thought */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 space-y-6">
          <div className="flex items-center gap-2 border-b border-neutral-800 pb-4">
            <BookOpen className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="text-base font-semibold text-neutral-100">Homepage Epilogue &amp; Closing Thought</h2>
              <p className="text-xs text-neutral-400">
                The poetic concluding verse displayed at the close of the homepage narrative.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Section Label
              </label>
              <input
                type="text"
                value={settings.epilogue_label || ''}
                onChange={(e) => setSettings({ ...settings, epilogue_label: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="Epilogue"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Epilogue Thought / Quote
              </label>
              <textarea
                rows={3}
                value={settings.epilogue_quote || ''}
                onChange={(e) => setSettings({ ...settings, epilogue_quote: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="Every page turned is a road travelled; every road travelled becomes a verse."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Author Attribution
              </label>
              <input
                type="text"
                value={settings.epilogue_author || ''}
                onChange={(e) => setSettings({ ...settings, epilogue_author: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="Bikash Baniya"
              />
            </div>
          </div>
        </div>

        {/* Buttons Bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleCancel}
            disabled={!isDirty || saving}
            className="rounded-lg border border-neutral-800 bg-neutral-900 px-5 py-2.5 text-sm font-medium text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={!isDirty || saving}
            className={`flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-medium transition-all ${
              isDirty && !saving
                ? 'bg-amber-500 text-neutral-950 hover:bg-amber-400 shadow-lg shadow-amber-500/10 cursor-pointer'
                : 'bg-neutral-800 text-neutral-500 border border-neutral-700/50 cursor-not-allowed'
            }`}
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Save</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
