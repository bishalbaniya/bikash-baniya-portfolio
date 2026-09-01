'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Volume2 } from 'lucide-react'
import { PoemMeta } from './PoemMeta'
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
    <div className="py-16 md:py-24">
      <div className="mx-auto max-w-2xl px-6 md:px-8 space-y-16">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/poetry"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-foreground-muted hover:text-foreground transition-colors font-sans"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Poems & Ghazals</span>
          </Link>

          {poem.audio_url && (
            <a
              href={poem.audio_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[11px] font-medium text-accent hover:bg-accent/20 transition-all font-sans"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>Listen to Recitation</span>
            </a>
          )}
        </div>

        {/* Poem Header */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-center border-b border-border/60 pb-10"
        >
          <PoemMeta
            language={poem.language}
            poemType={poem.poem_type}
            writtenLocation={poem.written_location}
            writtenAt={poem.written_at}
            className="justify-center"
          />

          <h1
            className={`text-3xl sm:text-4xl md:text-5xl text-foreground font-normal tracking-tight ${
              isNepali ? 'font-devanagari font-medium' : 'font-display'
            }`}
          >
            {poem.title}
          </h1>

          {poem.first_line && (
            <p className="text-sm italic text-foreground-muted font-sans max-w-md mx-auto">
              First line: &ldquo;{poem.first_line}&rdquo;
            </p>
          )}
        </motion.header>

        {/* Poem Stanzas Body */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          data-cursor="poetry"
          className={`space-y-8 text-center sm:text-left sm:pl-8 sm:border-l-2 sm:border-accent/20 ${
            isGhazal ? 'max-w-lg mx-auto' : ''
          }`}
        >
          {stanzas.map((stanza, idx) => (
            <div
              key={idx}
              className={`space-y-2 whitespace-pre-line ${
                isNepali ? 'poem-reading-stanza ne' : 'poem-reading-stanza'
              }`}
            >
              {stanza}
            </div>
          ))}
        </motion.article>

        {/* Postscript Signature */}
        <div className="pt-10 border-t border-border/60 flex items-baseline justify-between text-xs text-foreground-muted font-sans italic">
          <span>— Bikash Baniya</span>
          {poem.written_location && <span>{poem.written_location}</span>}
        </div>

        {/* Previous / Next Poem Navigation */}
        <nav className="grid grid-cols-2 gap-4 pt-6 border-t border-border/60 text-xs font-sans">
          {previous ? (
            <Link
              href={`/poetry/${previous.slug}`}
              className="group flex flex-col gap-1 text-left p-4 rounded-lg border border-border/60 hover:border-accent/40 bg-background-elevated transition-all"
            >
              <span className="text-[10px] uppercase tracking-wider text-foreground-faint">← Previous Poem</span>
              <span className="font-display text-sm font-medium text-foreground group-hover:text-accent truncate">
                {previous.title}
              </span>
            </Link>
          ) : <div />}

          {next ? (
            <Link
              href={`/poetry/${next.slug}`}
              className="group flex flex-col gap-1 text-right p-4 rounded-lg border border-border/60 hover:border-accent/40 bg-background-elevated transition-all"
            >
              <span className="text-[10px] uppercase tracking-wider text-foreground-faint">Next Poem →</span>
              <span className="font-display text-sm font-medium text-foreground group-hover:text-accent truncate">
                {next.title}
              </span>
            </Link>
          ) : <div />}
        </nav>

      </div>
    </div>
  )
}
