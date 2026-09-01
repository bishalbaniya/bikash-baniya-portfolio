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

  // Split poem into stanzas
  const stanzas = poem.full_poem
    ? poem.full_poem.split(/\n\s*\n/).filter((s) => s.trim().length > 0)
    : [poem.first_line || '']

  return (
    <div className="bg-poetry-bg text-poetry-text min-h-screen py-10 md:py-16">
      <div className="mx-auto max-w-4xl px-6 md:px-8 space-y-10">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/poetry"
            prefetch={true}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-poetry-muted hover:text-poetry-text transition-colors font-sans"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Poems & Ghazals</span>
          </Link>
        </div>

        {/* Asymmetric Header Layout: Left Title, Right Metadata & Audio */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end border-b border-poetry-border pb-8"
        >
          <div className="md:col-span-8 space-y-3">
            <PoemMeta
              language={poem.language}
              poemType={poem.poem_type}
              writtenLocation={poem.written_location}
              writtenAt={poem.written_at}
            />

            <h1
              className={`text-3xl sm:text-4xl md:text-5xl text-poetry-text font-normal tracking-tight ${
                isNepali ? 'font-devanagari font-medium' : 'font-display'
              }`}
            >
              {poem.title}
            </h1>

            {poem.first_line && (
              <p className="text-sm italic text-poetry-muted font-sans">
                First line: &ldquo;{poem.first_line}&rdquo;
              </p>
            )}
          </div>

          {/* Voice Recitation Player Column */}
          {poem.audio_url && (
            <div className="md:col-span-4 flex justify-start md:justify-end">
              <PoemAudioPlayer
                audioUrl={poem.audio_url}
                title={poem.title}
                className="w-full border-poetry-border bg-poetry-elevated"
              />
            </div>
          )}
        </motion.header>

        {/* Poem Stanzas Body with Wide Margin */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
          data-cursor="poetry"
          className="space-y-8 pl-4 sm:pl-8 border-l-2 border-poetry-accent/30 max-w-2xl"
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
        <div className="pt-8 border-t border-poetry-border flex items-baseline justify-between text-xs text-poetry-muted font-sans italic max-w-2xl">
          <span>— Bikash Baniya</span>
          {poem.written_location && <span>{poem.written_location}</span>}
        </div>

        {/* Previous / Next Navigation */}
        <nav className="grid grid-cols-2 gap-4 pt-6 border-t border-poetry-border text-xs font-sans">
          {previous ? (
            <Link
              href={`/poetry/${previous.slug}`}
              prefetch={true}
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
              prefetch={true}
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
