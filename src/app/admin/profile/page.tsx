'use client'

import React, { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { revalidateWebsite } from '@/app/actions/revalidate'
import { ImageUploader } from '@/components/admin/ImageUploader'
import { Loader2, Check, AlertCircle, Save } from 'lucide-react'
import type { Profile } from '@/lib/types/database'

export default function AdminProfilePage() {
  const [initialProfile, setInitialProfile] = useState<Partial<Profile>>({
    full_name: '',
    short_name: '',
    introduction: '',
    biography: '',
    current_chapter_label: '',
    current_chapter_description: '',
    birth_place: '',
    location: '',
    contact_email: '',
    profile_image: '',
    secondary_image: '',
  })
  const [profile, setProfile] = useState<Partial<Profile>>({
    full_name: '',
    short_name: '',
    introduction: '',
    biography: '',
    current_chapter_label: '',
    current_chapter_description: '',
    birth_place: '',
    location: '',
    contact_email: '',
    profile_image: '',
    secondary_image: '',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [chapterBadge, setChapterBadge] = useState('Present Chapter')
  const [chapterSubtitle, setChapterSubtitle] = useState('Still becoming')
  const [chapterStatus, setChapterStatus] = useState('Active chapter in progress')
  const [chapterSublocation, setChapterSublocation] = useState('Seoul & Incheon')

  const [initialChapterBadge, setInitialChapterBadge] = useState('Present Chapter')
  const [initialChapterSubtitle, setInitialChapterSubtitle] = useState('Still becoming')
  const [initialChapterStatus, setInitialChapterStatus] = useState('Active chapter in progress')
  const [initialChapterSublocation, setInitialChapterSublocation] = useState('Seoul & Incheon')

  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const supabase = createClient()

  const isDirty =
    (profile.full_name || '') !== (initialProfile.full_name || '') ||
    (profile.short_name || '') !== (initialProfile.short_name || '') ||
    (profile.introduction || '') !== (initialProfile.introduction || '') ||
    (profile.biography || '') !== (initialProfile.biography || '') ||
    (profile.current_chapter_label || '') !== (initialProfile.current_chapter_label || '') ||
    (profile.current_chapter_description || '') !== (initialProfile.current_chapter_description || '') ||
    (profile.birth_place || '') !== (initialProfile.birth_place || '') ||
    (profile.location || '') !== (initialProfile.location || '') ||
    (profile.contact_email || '') !== (initialProfile.contact_email || '') ||
    (profile.profile_image || '') !== (initialProfile.profile_image || '') ||
    (profile.secondary_image || '') !== (initialProfile.secondary_image || '') ||
    chapterBadge !== initialChapterBadge ||
    chapterSubtitle !== initialChapterSubtitle ||
    chapterStatus !== initialChapterStatus ||
    chapterSublocation !== initialChapterSublocation

  useEffect(() => {
    async function loadProfile() {
      try {
        const { data, error } = await supabase
          .from('profile')
          .select('*')
          .eq('id', 1)
          .maybeSingle()

        if (data) {
          const resolved = {
            ...data,
            full_name: data.full_name || 'Bikash Baniya',
          }
          setProfile(resolved)
          setInitialProfile(resolved)
          if (data.social_links && typeof data.social_links === 'object' && !Array.isArray(data.social_links)) {
            const meta = data.social_links as Record<string, string>
            if (meta.chapter_badge !== undefined) {
              setChapterBadge(meta.chapter_badge)
              setInitialChapterBadge(meta.chapter_badge)
            }
            if (meta.chapter_subtitle !== undefined) {
              setChapterSubtitle(meta.chapter_subtitle)
              setInitialChapterSubtitle(meta.chapter_subtitle)
            }
            if (meta.chapter_status !== undefined) {
              setChapterStatus(meta.chapter_status)
              setInitialChapterStatus(meta.chapter_status)
            }
            if (meta.chapter_sublocation !== undefined) {
              setChapterSublocation(meta.chapter_sublocation)
              setInitialChapterSublocation(meta.chapter_sublocation)
            }
          }
        } else {
          const fallbackProfile: Profile = {
            id: 1,
            full_name: 'Bikash Baniya',
            location: 'South Korea',
            current_chapter_label: 'Current Chapter',
            current_chapter_description: 'Living, studying, and writing in South Korea.',
          }
          setProfile(fallbackProfile)
          setInitialProfile(fallbackProfile)
          if (error) {
            console.warn('Profile fetch note:', error.message)
          }
        }
      } catch (err) {
        console.error('Failed to load profile:', err)
      } finally {
        setLoading(false)
      }
    }
    loadProfile()
  }, [supabase])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)

    try {
      const fullName = (profile.full_name || initialProfile.full_name || 'Bikash Baniya').trim()
      const payload: Record<string, unknown> = {
        id: 1,
        full_name: fullName,
        updated_at: new Date().toISOString(),
      }

      if (profile.short_name !== undefined) payload.short_name = profile.short_name
      if (profile.introduction !== undefined) payload.introduction = profile.introduction
      if (profile.biography !== undefined) payload.biography = profile.biography
      if (profile.current_chapter_label !== undefined) payload.current_chapter_label = profile.current_chapter_label
      if (profile.current_chapter_description !== undefined) payload.current_chapter_description = profile.current_chapter_description
      if (profile.birth_place !== undefined) payload.birth_place = profile.birth_place
      if (profile.location !== undefined) payload.location = profile.location
      if (profile.contact_email !== undefined) payload.contact_email = profile.contact_email
      if (profile.profile_image !== undefined) payload.profile_image = profile.profile_image
      if (profile.secondary_image !== undefined) payload.secondary_image = profile.secondary_image

      const chaptersChanged =
        chapterBadge !== initialChapterBadge ||
        chapterSubtitle !== initialChapterSubtitle ||
        chapterStatus !== initialChapterStatus ||
        chapterSublocation !== initialChapterSublocation

      if (chaptersChanged || !profile.social_links) {
        payload.social_links = {
          ...(typeof profile.social_links === 'object' && !Array.isArray(profile.social_links)
            ? profile.social_links
            : {}),
          chapter_badge: chapterBadge,
          chapter_subtitle: chapterSubtitle,
          chapter_status: chapterStatus,
          chapter_sublocation: chapterSublocation,
        }
      }

      const { error } = await supabase.from('profile').upsert(payload)

      if (error) throw error

      await revalidateWebsite(['/', '/about'])

      const updated = { ...profile, full_name: fullName }
      setProfile(updated)
      setInitialProfile(updated)
      setInitialChapterBadge(chapterBadge)
      setInitialChapterSubtitle(chapterSubtitle)
      setInitialChapterStatus(chapterStatus)
      setInitialChapterSublocation(chapterSublocation)

      setMessage({ type: 'success', text: 'Profile updated successfully!' })
      setTimeout(() => setMessage(null), 4000)
    } catch (err: unknown) {
      console.error('Failed to save profile:', err)
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save changes',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setProfile({ ...initialProfile })
    setChapterBadge(initialChapterBadge)
    setChapterSubtitle(initialChapterSubtitle)
    setChapterStatus(initialChapterStatus)
    setChapterSublocation(initialChapterSublocation)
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
        <h1 className="font-display text-3xl font-medium tracking-tight text-neutral-100">
          Profile & Identity
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          Manage your biographical details, current chapter status, and portraits.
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
            <Check className="h-4 w-4 text-emerald-400" />
          ) : (
            <AlertCircle className="h-4 w-4 text-red-400" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Core Identity */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 space-y-5">
          <h2 className="text-base font-semibold text-neutral-100">Biographical Information</h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={profile.full_name || ''}
                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Short Name / First Name
              </label>
              <input
                type="text"
                value={profile.short_name || ''}
                onChange={(e) => setProfile({ ...profile, short_name: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
              Short Introduction (Homepage & Meta Description)
            </label>
            <textarea
              rows={3}
              value={profile.introduction || ''}
              onChange={(e) => setProfile({ ...profile, introduction: e.target.value })}
              className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
              placeholder="I grew up in Manahari and am currently continuing my undergraduate studies in South Korea..."
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
              Full Biography (About Page)
            </label>
            <textarea
              rows={5}
              value={profile.biography || ''}
              onChange={(e) => setProfile({ ...profile, biography: e.target.value })}
              className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Birth Place
              </label>
              <input
                type="text"
                value={profile.birth_place || ''}
                onChange={(e) => setProfile({ ...profile, birth_place: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="Manahari, Makawanpur, Nepal"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Current Location
              </label>
              <input
                type="text"
                value={profile.location || ''}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="South Korea"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Contact Email
              </label>
              <input
                type="email"
                value={profile.contact_email || ''}
                onChange={(e) => setProfile({ ...profile, contact_email: e.target.value })}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="hello@bikashbaniya.com"
              />
            </div>
          </div>
        </div>

        {/* Current Chapter */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 space-y-5">
          <div className="border-b border-neutral-800 pb-3">
            <h2 className="text-base font-semibold text-neutral-100">Present Chapter Settings (Homepage)</h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Everything in the homepage &ldquo;Present Chapter&rdquo; card is editable from here.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Chapter Title
              </label>
              <input
                type="text"
                value={profile.current_chapter_label || ''}
                onChange={(e) =>
                  setProfile({ ...profile, current_chapter_label: e.target.value })
                }
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="South Korea / Now"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Subtitle Tag
              </label>
              <input
                type="text"
                value={chapterSubtitle}
                onChange={(e) => setChapterSubtitle(e.target.value)}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="Still becoming"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Top Badge Text
              </label>
              <input
                type="text"
                value={chapterBadge}
                onChange={(e) => setChapterBadge(e.target.value)}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="Present Chapter"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Footer Status Text
              </label>
              <input
                type="text"
                value={chapterStatus}
                onChange={(e) => setChapterStatus(e.target.value)}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="Active chapter in progress"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Sublocation / City
              </label>
              <input
                type="text"
                value={chapterSublocation}
                onChange={(e) => setChapterSublocation(e.target.value)}
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="Seoul & Incheon"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Chapter Reflection Quote / Description
              </label>
              <textarea
                rows={3}
                value={profile.current_chapter_description || ''}
                onChange={(e) =>
                  setProfile({ ...profile, current_chapter_description: e.target.value })
                }
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="Continuing undergraduate studies, exploring new rhythms, and writing quiet observations of life in between."
              />
            </div>
          </div>
        </div>

        {/* Portraits & Images */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 space-y-6">
          <div className="border-b border-neutral-800 pb-3">
            <h2 className="text-base font-semibold text-neutral-100">Portraits &amp; Imagery</h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Separate portraits for Homepage Hero and About page. Automatically optimized via Cloudinary.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <ImageUploader
              label="Homepage Hero Portrait"
              value={profile.profile_image}
              onChange={(url) => setProfile({ ...profile, profile_image: url })}
              onRemove={() => setProfile({ ...profile, profile_image: '' })}
              folder="bikash-portraits"
              aspectRatio="portrait"
            />

            <ImageUploader
              label="About Page Portrait"
              value={profile.secondary_image}
              onChange={(url) => setProfile({ ...profile, secondary_image: url })}
              onRemove={() => setProfile({ ...profile, secondary_image: '' })}
              folder="bikash-portraits"
              aspectRatio="portrait"
            />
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
