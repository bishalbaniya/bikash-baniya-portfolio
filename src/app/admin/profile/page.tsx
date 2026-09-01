'use client'

import React, { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { ImageUploader } from '@/components/admin/ImageUploader'
import { Loader2, Check, AlertCircle, Save } from 'lucide-react'
import type { Profile } from '@/lib/types/database'

export default function AdminProfilePage() {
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
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const supabase = createClient()

  useEffect(() => {
    async function loadProfile() {
      try {
        const { data, error } = await supabase
          .from('profile')
          .select('*')
          .eq('id', 1)
          .maybeSingle()

        if (data) {
          setProfile(data)
        } else if (error) {
          console.warn('Profile fetch note:', error.message)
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
      const { error } = await supabase
        .from('profile')
        .upsert({
          id: 1,
          ...profile,
          updated_at: new Date().toISOString(),
        })

      if (error) throw error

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
                required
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
          <h2 className="text-base font-semibold text-neutral-100">Present Chapter Settings</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Chapter Label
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
                Chapter Description
              </label>
              <input
                type="text"
                value={profile.current_chapter_description || ''}
                onChange={(e) =>
                  setProfile({ ...profile, current_chapter_description: e.target.value })
                }
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950/80 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-500 focus:outline-none"
                placeholder="A new place, a different rhythm, and another chapter still being written."
              />
            </div>
          </div>
        </div>

        {/* Portraits & Images */}
        <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 space-y-6">
          <h2 className="text-base font-semibold text-neutral-100">Portraits & Imagery</h2>
          <p className="text-xs text-neutral-400">
            Uploaded images are automatically converted to WebP and optimized via Cloudinary.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <ImageUploader
              label="Primary Portrait (Hero & Meta)"
              value={profile.profile_image}
              onChange={(url) => setProfile({ ...profile, profile_image: url })}
              onRemove={() => setProfile({ ...profile, profile_image: '' })}
              folder="bikash-portraits"
              aspectRatio="portrait"
            />

            <ImageUploader
              label="Secondary Portrait (About / Present Chapter)"
              value={profile.secondary_image}
              onChange={(url) => setProfile({ ...profile, secondary_image: url })}
              onRemove={() => setProfile({ ...profile, secondary_image: '' })}
              folder="bikash-portraits"
              aspectRatio="portrait"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-medium text-neutral-950 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-50 transition-all cursor-pointer"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Saving Profile...</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Save Profile Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
