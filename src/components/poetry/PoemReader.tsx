'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { PoemMeta } from './PoemMeta'
import { PoemAudioPlayer } from '@/components/audio/PoemAudioPlayer'
import type { Poem } from '@/lib/types/database'

interface PoemReaderProps {
  poem: Poem
  previous?: Poem | null
  next?: Poem | null
}

export function PoemReader({ poem, previous, next }: PoemReaderProps) {
  const isNepali = poem.language === 'ne'
  const isGhazal = poem.poem_type === 'ghazal'

  // Split poem into stanzas by double newlines or single newlines
  const stanzas = poem.full_poem
    ? poem.full_poem.split(/\n\s*\n/).filter((s) => s.trim().length > 0)
    : [poem.first_line || '']

  return (
    <div className="bg-poetry-bg text-poetry-text min-h-screen py-12 md:py-20">
      <div className="mx-auto max-w-2xl px-6 md:px-8 space-y-12">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/poetry"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-poetry-muted hover:text-poetry-text transition-colors font-sans"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Manuscript Index</span>
          </Link>
        </div>

        {/* Audio Player (if voice recitation exists) */}
        {poem.audio_url && (
          <div className="flex justify-center">
            <PoemAudioPlayer
              audioUrl={poem.audio_url}
              title={poem.title}
              className="w-full border-poetry-border bg-poetry-elevated"
            />
          </div>
        )}

        {/* Poem Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 text-center border-b border-poetry-border pb-10"
        >
          <PoemMeta
            language={poem.language}
            poemType={poem.poem_type}
            writtenLocation={poem.written_location}
            writtenAt={poem.written_at}
            className="justify-center"
          />

          <h1
            className={`text-3xl sm:text-4xl md:text-5xl text-poetry-text font-normal tracking-tight ${
              isNepali ? 'font-devanagari font-medium' : 'font-display'
            }`}
          >
            {poem.title}
          </h1>

          {poem.first_line && (
            <p className="text-sm italic text-poetry-muted font-sans max-w-md mx-auto">
              First line: &ldquo;{poem.first_line}&rdquo;
            </p>
          )}
        </motion.header>

        {/* Poem Stanzas Body with Manuscript Margins */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          data-cursor="poetry"
          className={`space-y-8 text-center sm:text-left sm:pl-8 sm:border-l-2 sm:border-poetry-accent/30 ${
            isGhazal ? 'max-w-lg mx-auto' : ''
          }`}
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
        </motion.article>

        {/* Postscript Signature */}
        <div className="pt-10 border-t border-poetry-border flex items-baseline justify-between text-xs text-poetry-muted font-sans italic">
          <span>— Bikash Baniya</span>
          {poem.written_location && <span>Preserved in {poem.written_location}</span>}
        </div>

        {/* Previous / Next Poem Navigation */}
        <nav className="grid grid-cols-2 gap-4 pt-6 border-t border-poetry-border text-xs font-sans">
          {previous ? (
            <Link
              href={`/poetry/${previous.slug}`}
              className="group flex flex-col gap-1 text-left p-4 rounded-xl border border-poetry-border bg-poetry-elevated hover:border-poetry-accent/60 transition-all"
            >
              <span className="text-[10px] uppercase tracking-wider text-poetry-muted">← Previous Verse</span>
              <span className="font-display text-sm font-medium text-poetry-text group-hover:text-poetry-accent truncate">
                {previous.title}
              </span>
            </Link>
          ) : <div />}

          {next ? (
            <Link
              href={`/poetry/${next.slug}`}
              className="group flex flex-col gap-1 text-right p-4 rounded-xl border border-poetry-border bg-poetry-elevated hover:border-poetry-accent/60 transition-all"
            >
              <span className="text-[10px] uppercase tracking-wider text-poetry-muted">Next Verse →</span>
              <span className="font-display text-sm font-medium text-poetry-text group-hover:text-poetry-accent truncate">
                {next.title}
              </span>
            </Link>
          ) : <div />}
        </nav>

      </div>
    </div>
  )
}
