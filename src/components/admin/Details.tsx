'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { ImageUploader } from './ImageUploader'
import { useProtection } from './Editing'
import { revalidateWebsite } from '@/app/actions/revalidate'
const fields = {
  profile: {
    full_name: 'Full name',
    short_name: 'Short name',
    introduction: 'Introduction',
    biography: 'Biography',
    birth_place: 'Birthplace',
    location: 'Current location',
    contact_email: 'Contact email',
    profile_image: 'Homepage portrait',
    secondary_image: 'About portrait',
  },
  site_settings: {
    site_title: 'Site title',
    site_description: 'Site description',
    contact_email: 'Contact email',
    favicon_url: 'Favicon',
    background_music_url: 'Music URL',
    background_music_enabled: 'Enable background music',
    default_music_volume: 'Default music volume',
    poetry_music_volume: 'Background during poetry (% of listener volume)',
    narration_volume: 'Poetry voice volume',
  },
}
const volumeDefaults = new Map([
  ['default_music_volume', 0.25],
  ['poetry_music_volume', 0.18],
  ['narration_volume', 1],
])

type Values = Record<string, string | boolean | number | null>
export function Details({ table }: { table: keyof typeof fields }) {
  const [source, load] = useState<Values>(),
    [changes, edit] = useState<Values>({}),
    [busy, wait] = useState(false),
    [message, tell] = useState('')
  const dirty = Object.keys(changes).length > 0
  useProtection(dirty)
  useEffect(() => {
    const db = createClient()
    async function start() {
      const { data, error } = await db.from(table).select('*').eq('id', 1).single()
      if (error) {
        tell(error.message)
        return
      }
      load(data)
    }
    start()
  }, [table])
  function patch(key: string, value: Values[string]) {
    edit((old) => ({ ...old, [key]: value }))
    tell('')
  }
  async function upload(file: File) {
    wait(true)
    try {
      const body = new FormData()
      body.set('file', file)
      body.set('folder', 'bikash-website/music')
      const response = await fetch('/api/upload', { method: 'POST', body })
      const result = await response.json()
      if (!response.ok) throw Error(result.error)
      patch('background_music_url', result.url)
    } catch {
      tell('Audio upload failed. Check the file and try again.')
    } finally {
      wait(false)
    }
  }
  return (
    <form
      className="editor"
      onSubmit={async (e) => {
        e.preventDefault()
        wait(true)
        try {
          const { data, error } = await createClient()
            .from(table)
            .update({ ...changes, updated_at: new Date().toISOString() })
            .eq('id', 1)
            .select()
            .single()
          if (error) throw Error(error.message)
          load(data)
          edit({})
          const res = await revalidateWebsite()
          tell(res.success ? 'Changes saved.' : 'Saved. Refresh the live site from the sidebar.')
        } catch (error) {
          tell(error instanceof Error ? error.message : 'Save failed.')
        } finally {
          wait(false)
        }
      }}
    >
      <h1>{table === 'profile' ? 'Profile' : 'General Settings'}</h1>
      {!source && !message && <p>Loading…</p>}
      {source && (
        <fieldset disabled={busy}>
          {Object.entries(fields[table]).map(([key, label]) => {
            const value = key in changes ? changes[key] : source[key]
            const text = String(value ?? '')
            const defaultLevel = volumeDefaults.get(key)
            if (defaultLevel !== undefined) {
              const level = Number(value ?? defaultLevel)
              return (
                <label key={key}>
                  <span>{label} · {Math.round(level * 100)}%</span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={level}
                    aria-valuetext={Math.round(level * 100) + '%'}
                    onChange={(e) => patch(key, e.target.valueAsNumber)}
                  />
                </label>
              )
            }
            if (key.endsWith('_image') || key === 'favicon_url')
              return (
                <ImageUploader
                  key={key}
                  label={label}
                  aspectRatio={key.endsWith('_image') ? 'portrait' : 'square'}
                  folder="bikash-website/profile"
                  value={text}
                  onChange={(url) => patch(key, url)}
                />
              )
            return (
              <label key={key}>
                {label}
                {key === 'background_music_enabled' ? (
                  <input type="checkbox" checked={!!value} onChange={(e) => patch(key, e.target.checked)} />
                ) : ['biography', 'introduction', 'site_description'].includes(key) ? (
                  <textarea
                    rows={key === 'biography' ? 8 : 3}
                    value={text}
                    onChange={(e) => patch(key, e.target.value)}
                  />
                ) : (
                  <input
                    type={key === 'contact_email' ? 'email' : 'text'}
                    required={['site_title', 'full_name'].includes(key)}
                    value={text}
                    onChange={(e) => patch(key, e.target.value)}
                  />
                )}
              </label>
            )
          })}
          {table === 'site_settings' && (
            <label>
              Upload music
              <input
                type="file"
                accept="audio/*"
                onChange={(e) => {
                  if (e.target.files?.[0]) upload(e.target.files[0])
                }}
              />
            </label>
          )}
        </fieldset>
      )}
      <div className="actions">
        <button disabled={!dirty || busy}>{busy ? 'Working…' : 'Save changes'}</button>
        <button type="button" className="secondary" disabled={!dirty || busy} onClick={() => edit({})}>
          Reset
        </button>
        <span role="status">{message}</span>
      </div>
    </form>
  )
}
