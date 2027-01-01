'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { PoemAudioPlayer } from '@/components/audio/PoemAudioPlayer'
import type { Poem } from '@/lib/types/database'

interface PoemReaderProps {
  poem: Poem
  narrationVolume?: number
  previous?: Poem | null
  next?: Poem | null
}

const LANGUAGE_LABELS: Record<string, string> = {
  ne: 'नेपाली',
  en: 'English',
  hi: 'Hindi',
  ko: '한국어',
  ja: '日本語',
  mixed: 'Mixed',
}

function getLanguageLabel(code: string): string {
  return LANGUAGE_LABELS[code] || code.toUpperCase()
}

export function PoemReader({ poem, previous, next, narrationVolume }: PoemReaderProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>(poem.language || 'en')

  const translations = poem.translations
  // Build available languages — primary + any translation with real content
  const availableLanguages: Array<{ code: string; label: string }> = [
    { code: poem.language || 'en', label: getLanguageLabel(poem.language || 'en') },
  ]
  if (translations) {
    for (const [code, data] of Object.entries(translations)) {
      if (code !== poem.language && (data?.title || data?.content || data?.full_poem)) {
        availableLanguages.push({ code, label: getLanguageLabel(code) })
      }
    }
  }

  // Resolve active language content & audio
  const isOriginalLanguage = selectedLanguage === poem.language
  const activeTranslation = translations ? translations[selectedLanguage] : null
  const currentAudioUrl = (isOriginalLanguage ? poem.audio_url : activeTranslation?.audio_url)?.trim()
  const currentTitle = (!isOriginalLanguage && activeTranslation?.title) || poem.title
  const currentFullPoem =
    (!isOriginalLanguage && (activeTranslation?.content || activeTranslation?.full_poem)) || poem.full_poem
  const currentFirstLine = (!isOriginalLanguage && activeTranslation?.first_line) || poem.first_line

  // Split poem into stanzas
  const stanzas = currentFullPoem
    ? currentFullPoem.split(/\n\s*\n/).filter((s) => s.trim().length > 0)
    : [currentFirstLine || '']

  return (
    <article className="reader poem-reader">
      <div className="flex flex-wrap justify-between gap-4">
        <Link className="under" href="/poetry">
          Poetry
        </Link>
        {availableLanguages.length > 1 && (
          <div className="flex flex-wrap gap-4">
            {availableLanguages.map((l) => (
              <button
                key={l.code}
                lang={l.code}
                aria-pressed={l.code === selectedLanguage}
                onClick={() => setSelectedLanguage(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div lang={selectedLanguage}>
        <h1>{currentTitle}</h1>
        <p className="details">
          {[activeTranslation?.written_location || poem.written_location, poem.written_at]
            .filter(Boolean)
            .join(' · ')}
        </p>
        {currentAudioUrl && (
          <div lang="en">
            <PoemAudioPlayer
              key={currentAudioUrl}
              title={currentTitle}
              audioUrl={currentAudioUrl}
              initialVolume={narrationVolume}
            />
          </div>
        )}
        <div className="verse">
          {stanzas.map((s, i) => (
            <p key={i}>{s}</p>
          ))}
        </div>
      </div>
      <p className="mt-8">
        — <Link className="under" href="/about" rel="author">Bikash Baniya</Link>
      </p>
      <nav className="adjacent">
        {previous && <Link href={'/poetry/' + previous.slug}>Previous · {previous.title}</Link>}
        {next && <Link href={'/poetry/' + next.slug}>Next · {next.title}</Link>}
      </nav>
    </article>
  )
}
