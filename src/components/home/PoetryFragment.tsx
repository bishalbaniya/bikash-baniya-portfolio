'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Feather } from 'lucide-react'
import { LanguageBadge } from '@/components/poetry/LanguageBadge'
import type { Poem } from '@/lib/types/database'

interface PoetryFragmentProps {
  poem?: Poem | null
}

export function PoetryFragment({ poem }: PoetryFragmentProps) {
  if (!poem) return null

  const isNepali = poem.language === 'ne'
  // Extract stanzas or first few lines
  const lines = poem.full_poem
    ? poem.full_poem.split('\n').filter((l) => l.trim().length > 0).slice(0, 4)
    : poem.first_line ? [poem.first_line] : ['I carried yesterday', 'into every tomorrow.']

  return (
    <section className="py-20 md:py-28 border-t border-border/60 bg-background-elevated/40">
      <div className="mx-auto max-w-3xl px-6 md:px-8 text-center space-y-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3"
        >
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-accent font-sans">
            <Feather className="h-3.5 w-3.5" />
            <span>Featured Verse</span>
          </span>
          <LanguageBadge language={poem.language} />
        </motion.div>

        {/* Book Excerpt / Stanzas */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          data-cursor="poetry"
          className="space-y-4 max-w-xl mx-auto py-2"
        >
          <h2
            className={`text-xl sm:text-2xl text-foreground font-normal tracking-tight ${
              isNepali ? 'font-devanagari font-medium' : 'font-display'
            }`}
          >
            {poem.title}
          </h2>

          <div
            className={`space-y-2.5 ${
              isNepali ? 'poem-reading-stanza ne' : 'poem-reading-stanza'
            }`}
          >
            {lines.map((line, idx) => (
              <p key={idx} className="transition-opacity hover:opacity-80">
                {line}
              </p>
            ))}
          </div>

          {poem.written_location && (
            <p className="pt-4 text-[11px] italic text-foreground-muted font-sans">
              — Written in {poem.written_location}
            </p>
          )}
        </motion.div>

        {/* Action Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="pt-2"
        >
          <Link
            href={poem.slug ? `/poetry/${poem.slug}` : '/poetry'}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-accent hover:text-foreground font-medium transition-colors font-sans border-b border-accent/40 pb-0.5 hover:border-foreground"
          >
            <span>Read complete poem</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
