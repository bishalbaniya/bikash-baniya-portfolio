import React from 'react'
import Link from 'next/link'
import { ArrowRight, Feather } from 'lucide-react'
import { LanguageBadge } from '@/components/poetry/LanguageBadge'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import type { Poem } from '@/lib/types/database'

interface PoetryFragmentProps {
  poem?: Poem | null
}

export function PoetryFragment({ poem }: PoetryFragmentProps) {
  if (!poem) return null

  const isNepali = poem.language === 'ne'
  const lines = poem.full_poem
    ? poem.full_poem.split('\n').filter((l) => l.trim().length > 0).slice(0, 4)
    : poem.first_line ? [poem.first_line] : ['I carried yesterday', 'into every tomorrow.']

  return (
    <section className="py-24 sm:py-32 md:py-40 border-t border-poetry-border bg-poetry-bg text-poetry-text">
      <div className="mx-auto max-w-3xl px-6 md:px-8 text-center space-y-10">
        
        {/* Manuscript Opening Header */}
        <ScrollReveal className="flex items-center justify-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-medium tracking-[0.25em] uppercase text-poetry-accent">
            <Feather className="h-3.5 w-3.5" />
            <span>Manuscript Excerpt</span>
          </span>
          <LanguageBadge language={poem.language} />
        </ScrollReveal>

        {/* Opened Parchment Page Card */}
        <ScrollReveal
          delay={80}
          className="mx-auto max-w-xl rounded-2xl border border-poetry-border bg-poetry-elevated p-8 sm:p-12 shadow-soft space-y-6"
        >
          <div data-cursor="poetry" className="space-y-6">
            <h2
              className={`text-2xl sm:text-3xl text-poetry-text font-normal tracking-tight ${
                isNepali ? 'font-devanagari font-medium' : 'font-display'
              }`}
            >
              {poem.title}
            </h2>

            <div
              className={`space-y-3 ${
                isNepali ? 'poem-reading-stanza ne' : 'poem-reading-stanza'
              }`}
            >
              {lines.map((line, idx) => (
                <p key={idx} className="transition-opacity hover:opacity-75">
                  {line}
                </p>
              ))}
            </div>

            {poem.written_location && (
              <p className="pt-4 text-xs italic text-poetry-muted font-sans border-t border-poetry-border/60">
                — Preserved from {poem.written_location}
              </p>
            )}
          </div>
        </ScrollReveal>

        {/* Action Link */}
        <ScrollReveal delay={140} className="pt-2">
          <Link
            href={poem.slug ? `/poetry/${poem.slug}` : '/poetry'}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-poetry-accent hover:text-poetry-text font-medium transition-colors font-sans border-b border-poetry-border pb-0.5 hover:border-poetry-text"
          >
            <span>Enter poetry reading room</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </ScrollReveal>

      </div>
    </section>
  )
}
