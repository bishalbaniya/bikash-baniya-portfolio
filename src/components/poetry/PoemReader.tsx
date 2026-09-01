'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Feather } from 'lucide-react'
import { LanguageSwitch } from './LanguageSwitch'
import { PoemAudioPlayer } from '@/components/audio/PoemAudioPlayer'
import { CoverImage } from '@/components/media/CoverImage'
import type { Poem } from '@/lib/types/database'

interface PoemReaderProps {
  poem: Poem
  previous?: Poem | null
  next?: Poem | null
}

export function PoemReader({ poem, previous, next }: PoemReaderProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>(poem.language || 'en')

  // Parse translations if present
  const translations = (poem.translations as Record<string, { title: string; content?: string | null; first_line?: string | null; full_poem?: string | null; audio_url?: string | null; written_location?: string | null }> | null) || null
  
  // Resolve active language content & audio
  const activeTranslation = translations ? translations[selectedLanguage] : null
  const currentTitle = activeTranslation?.title || poem.title
  const currentFirstLine = activeTranslation?.first_line || poem.first_line
  const currentFullPoem = activeTranslation?.content || activeTranslation?.full_poem || poem.full_poem
  const currentAudioUrl = activeTranslation?.audio_url || (selectedLanguage === poem.language ? poem.audio_url : null) || poem.audio_url
  const currentWrittenLocation = activeTranslation?.written_location || poem.written_location
  const isNepali = selectedLanguage === 'ne'

  // Split poem into stanzas
  const stanzas = currentFullPoem
    ? currentFullPoem.split(/\n\s*\n/).filter((s) => s.trim().length > 0)
    : [currentFirstLine || '']

  return (
    <div className="bg-poetry-bg text-poetry-text min-h-screen py-6 sm:py-10 md:py-14">
      <div className="mx-auto max-w-6xl lg:max-w-7xl px-6 sm:px-8 md:px-12 space-y-8 sm:space-y-10">
        
        {/* Navigation Breadcrumb & Language Switch Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            href="/poetry"
            prefetch={true}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-poetry-muted hover:text-poetry-text transition-colors font-sans"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Poetry Collection</span>
          </Link>

          {/* Interactive Language Switcher */}
          <LanguageSwitch
            currentLanguage={selectedLanguage}
            onLanguageChange={(lang) => setSelectedLanguage(lang)}
          />
        </div>

        {/* Full Width 2-Column Asymmetric Layout: Left (Poem & Stanzas), Right (Metadata & Audio) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* LEFT SIDE: Title, First Line, Stanzas, Signature */}
          <motion.div
            key={selectedLanguage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="lg:col-span-8 space-y-6 sm:space-y-8"
          >
            <div className="space-y-3">
              <h1
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-poetry-text font-normal tracking-tight leading-[1.18] ${
                  isNepali ? 'font-devanagari font-medium' : 'font-display'
                }`}
              >
                {currentTitle}
              </h1>

              {currentFirstLine && (
                <p
                  className={`text-lg sm:text-xl text-poetry-muted italic ${
                    isNepali ? 'font-devanagari' : 'font-display'
                  }`}
                >
                  &ldquo;{currentFirstLine}&rdquo;
                </p>
              )}
            </div>

            {/* Poem Body / Stanzas */}
            <article
              data-cursor="poetry"
              className="space-y-6 sm:space-y-8 pt-2 pl-4 sm:pl-6 border-l-2 border-poetry-accent/25"
            >
              {stanzas.map((stanza, idx) => (
                <div
                  key={idx}
                  className={`space-y-2 whitespace-pre-line text-poetry-text ${
                    isNepali ? 'poem-reading-stanza ne' : 'poem-reading-stanza'
                  }`}
                >
                  {stanza}
                </div>
              ))}
            </article>

            {/* Postscript Signature */}
            <div className="pt-6 flex items-baseline justify-between text-xs text-poetry-muted font-sans italic max-w-xl">
              <span>— Bikash Baniya</span>
              {currentWrittenLocation && <span>{currentWrittenLocation}</span>}
            </div>
          </motion.div>

          {/* RIGHT SIDE: Aesthetic Listen Voice Player & Cover Artwork (Sticky on Desktop) */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-4 lg:sticky lg:top-24 space-y-6"
          >
            <div className="space-y-6">
              
              {/* Aesthetic Voice Recitation Player */}
              {currentAudioUrl ? (
                <div className="rounded-2xl border border-poetry-border/80 bg-poetry-elevated p-6 sm:p-7 shadow-soft space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-sans font-medium uppercase tracking-widest text-poetry-accent flex items-center gap-1.5">
                      <Feather className="h-3.5 w-3.5" />
                      <span>Recitation</span>
                    </span>
                    <span className="text-xs text-poetry-muted font-sans font-medium">
                      {isNepali ? 'नेपाली वाचन' : 'English Voice'}
                    </span>
                  </div>

                  <PoemAudioPlayer
                    key={`${selectedLanguage}-${currentAudioUrl}`}
                    audioUrl={currentAudioUrl}
                    title={currentTitle}
                    className="w-full border-poetry-border bg-poetry-bg shadow-none"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-poetry-border/60 bg-poetry-elevated/60 p-6 text-center space-y-2">
                  <span className="text-xs text-poetry-muted font-sans italic">
                    Audio recording in {isNepali ? 'Nepali' : 'English'} coming soon.
                  </span>
                </div>
              )}

              {/* Cover Artwork if Available */}
              {poem.cover_image && (
                <div className="overflow-hidden rounded-xl memory-frame">
                  <CoverImage
                    src={poem.cover_image}
                    alt={currentTitle}
                    aspectRatio="book"
                  />
                </div>
              )}

            </div>
          </motion.aside>

        </div>

        {/* Previous / Next Navigation */}
        <nav className="grid grid-cols-2 gap-4 pt-8 text-xs font-sans">
          {previous ? (
            <Link
              href={`/poetry/${previous.slug}`}
              prefetch={true}
              className="group flex flex-col gap-1 text-left p-4 sm:p-5 rounded-xl border border-poetry-border bg-poetry-elevated hover:border-poetry-accent transition-all shadow-soft"
            >
              <span className="text-[10px] uppercase tracking-wider text-poetry-muted">← Previous Verse</span>
              <span className="font-display text-sm sm:text-base font-medium text-poetry-text group-hover:text-poetry-accent truncate">
                {previous.title}
              </span>
            </Link>
          ) : <div />}

          {next ? (
            <Link
              href={`/poetry/${next.slug}`}
              prefetch={true}
              className="group flex flex-col gap-1 text-right p-4 sm:p-5 rounded-xl border border-poetry-border bg-poetry-elevated hover:border-poetry-accent transition-all shadow-soft"
            >
              <span className="text-[10px] uppercase tracking-wider text-poetry-muted">Next Verse →</span>
              <span className="font-display text-sm sm:text-base font-medium text-poetry-text group-hover:text-poetry-accent truncate">
                {next.title}
              </span>
            </Link>
          ) : <div />}
        </nav>

      </div>
    </div>
  )
}

