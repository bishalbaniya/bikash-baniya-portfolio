import React from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpen } from 'lucide-react'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export function ClosingThought() {
  return (
    <section className="py-24 sm:py-32 md:py-40 border-t border-border/60 bg-background">
      <div className="mx-auto max-w-2xl px-6 md:px-8 text-center space-y-8">
        
        <ScrollReveal className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.25em] uppercase text-accent font-sans">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Epilogue · Continuous Journey</span>
        </ScrollReveal>

        <ScrollReveal delay={80} className="space-y-4">
          <p className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground font-normal leading-relaxed italic">
            &ldquo;Every page turned is a road travelled; every road travelled becomes a verse.&rdquo;
          </p>
          <p className="text-xs text-foreground-muted font-sans uppercase tracking-widest pt-2">
            — Bikash Baniya · South Korea
          </p>
        </ScrollReveal>

        <ScrollReveal delay={160} className="pt-6 flex flex-wrap items-center justify-center gap-6">
          <Link
            href="/journey"
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background-elevated px-5 py-2.5 text-xs uppercase tracking-wider text-foreground hover:border-accent hover:text-accent font-medium font-sans transition-all shadow-soft"
          >
            <span>Read Journey</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <Link
            href="/poetry"
            className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-5 py-2.5 text-xs uppercase tracking-wider text-accent hover:bg-accent/20 font-medium font-sans transition-all"
          >
            <span>Read Poetry</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </ScrollReveal>

      </div>
    </section>
  )
}
