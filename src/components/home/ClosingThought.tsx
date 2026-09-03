import React from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import { ScrollReveal } from '@/components/common/ScrollReveal'

interface ClosingThoughtProps {
  label?: string
  quote?: string
  author?: string
}

export function ClosingThought({
  label = 'Epilogue',
  quote = 'Every page turned is a road travelled; every road travelled becomes a verse.',
  author = 'Bikash Baniya',
}: ClosingThoughtProps) {
  const displayLabel = label?.trim() || 'Epilogue'
  const displayQuote = quote?.trim() || 'Every page turned is a road travelled; every road travelled becomes a verse.'
  const rawAuthor = author?.trim() || 'Bikash Baniya'
  const displayAuthor = rawAuthor.startsWith('—') || rawAuthor.startsWith('-') ? rawAuthor : `— ${rawAuthor}`

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-home-bg">
      <div className="mx-auto max-w-2xl px-6 md:px-8 text-center space-y-6">
        
        <ScrollReveal className="inline-flex items-center gap-2 text-[11px] font-sans font-medium tracking-[0.25em] uppercase text-accent">
          <BookOpen className="h-3.5 w-3.5" />
          <span>{displayLabel}</span>
        </ScrollReveal>

        <ScrollReveal delay={80} className="space-y-3">
          <p className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground font-normal leading-relaxed italic">
            &ldquo;{displayQuote}&rdquo;
          </p>
          <p className="text-xs text-foreground-muted font-sans uppercase tracking-widest pt-1">
            {displayAuthor}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={140} className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/journey"
            prefetch={true}
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-home-elevated px-5 py-2 text-xs uppercase tracking-wider text-foreground hover:border-accent hover:text-accent font-medium font-sans transition-all shadow-soft"
          >
            <span>Read Journey</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="/poetry"
            prefetch={true}
            className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-2 text-xs uppercase tracking-wider text-accent hover:bg-accent/20 font-medium font-sans transition-all"
          >
            <span>Read Poetry</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </ScrollReveal>

      </div>
    </section>
  )
}
