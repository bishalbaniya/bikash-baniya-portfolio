'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, Calendar, Feather, Globe } from 'lucide-react'
import { LanguageBadge } from './LanguageBadge'
import { PoemAudioPlayer } from '@/components/audio/PoemAudioPlayer'
import { CoverImage } from '@/components/media/CoverImage'
import type { Poem } from '@/lib/types/database'

interface PoemReaderProps {
  poem: Poem
  previous?: Poem | null
  next?: Poem | null
}

const typeLabels: Record<string, string> = {
  poem: 'Poem · कविता',
  ghazal: 'Ghazal · गजल',
  other: 'Verse',
}

export function PoemReader({ poem, previous, next }: PoemReaderProps) {
  const isNepali = poem.language === 'ne'

  // Split poem into stanzas
  const stanzas = poem.full_poem
    ? poem.full_poem.split(/\n\s*\n/).filter((s) => s.trim().length > 0)
    : [poem.first_line || '']

  return (
    <div className="bg-poetry-bg text-poetry-text min-h-screen py-8 sm:py-12 md:py-16">
      <div className="mx-auto max-w-6xl lg:max-w-7xl px-6 sm:px-8 md:px-12 space-y-10">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/poetry"
            prefetch={true}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-poetry-muted hover:text-poetry-text transition-colors font-sans"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Poetry Collection</span>
          </Link>
        </div>

        {/* Full Width 2-Column Asymmetric Layout: Left (Poem & Stanzas), Right (Metadata & Audio) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* LEFT SIDE: Title, First Line, Stanzas, Signature */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-8 space-y-8"
          >
            <div className="space-y-4">
              <h1
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] text-poetry-text font-normal tracking-tight leading-[1.16] ${
                  isNepali ? 'font-devanagari font-medium' : 'font-display'
                }`}
              >
                {poem.title}
              </h1>

              {poem.first_line && (
                <p
                  className={`text-lg sm:text-xl text-poetry-muted italic ${
                    isNepali ? 'font-devanagari' : 'font-display'
                  }`}
                >
                  &ldquo;{poem.first_line}&rdquo;
                </p>
              )}
            </div>

            {/* Poem Body / Stanzas */}
            <article
              data-cursor="poetry"
              className="space-y-8 pt-4 pl-4 sm:pl-6 border-l-2 border-poetry-accent/25"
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
            <div className="pt-8 flex items-baseline justify-between text-xs text-poetry-muted font-sans italic max-w-xl">
              <span>— Bikash Baniya</span>
              {poem.written_location && <span>{poem.written_location}</span>}
            </div>
          </motion.div>

          {/* RIGHT SIDE: Date, Location, Language, Audio Player, Metadata (Sticky) */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-4 lg:sticky lg:top-24 space-y-6"
          >
            <div className="rounded-2xl border border-poetry-border/70 bg-poetry-elevated p-6 sm:p-7 shadow-soft space-y-6">
              
              {/* Poem Classification & Language */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-sans font-semibold tracking-widest uppercase text-poetry-accent">
                    {typeLabels[poem.poem_type || 'poem'] || poem.poem_type || 'Poem'}
                  </span>
                  <LanguageBadge language={poem.language} />
                </div>

                <div className="space-y-3 pt-2 text-xs font-sans text-poetry-muted">
                  {poem.written_at && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-poetry-muted">
                        <Calendar className="h-3.5 w-3.5 text-poetry-accent" />
                        <span>Date</span>
                      </span>
                      <span className="font-medium text-poetry-text">{poem.written_at}</span>
                    </div>
                  )}

                  {poem.written_location && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-poetry-muted">
                        <MapPin className="h-3.5 w-3.5 text-poetry-accent" />
                        <span>Location</span>
                      </span>
                      <span className="font-medium text-poetry-text">{poem.written_location}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-poetry-muted">
                      <Globe className="h-3.5 w-3.5 text-poetry-accent" />
                      <span>Language</span>
                    </span>
                    <span className="font-medium text-poetry-text">
                      {isNepali ? 'Nepali (नेपाली)' : 'English'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Voice Recitation Audio Player */}
              {poem.audio_url && (
                <div className="pt-2 space-y-2">
                  <span className="text-[11px] font-sans font-medium uppercase tracking-wider text-poetry-accent flex items-center gap-1.5">
                    <Feather className="h-3.5 w-3.5" />
                    <span>Voice Recitation</span>
                  </span>
                  <PoemAudioPlayer
                    audioUrl={poem.audio_url}
                    title={poem.title}
                    className="w-full border-poetry-border bg-poetry-bg shadow-none"
                  />
                </div>
              )}

              {/* Cover Artwork if Available */}
              {poem.cover_image && (
                <div className="pt-2">
                  <div className="w-full overflow-hidden rounded-lg shadow-sm">
                    <CoverImage
                      src={poem.cover_image}
                      alt={poem.title}
                      aspectRatio="book"
                    />
                  </div>
                </div>
              )}

            </div>
          </motion.aside>

        </div>

        {/* Previous / Next Navigation */}
        <nav className="grid grid-cols-2 gap-4 pt-10 text-xs font-sans">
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
