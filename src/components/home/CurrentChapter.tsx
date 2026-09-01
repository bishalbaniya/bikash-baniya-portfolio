import React from 'react'
import { Bookmark, Sparkles, MapPin } from 'lucide-react'
import { ScrollReveal } from '@/components/common/ScrollReveal'

interface CurrentChapterProps {
  label?: string | null
  description?: string | null
  location?: string | null
}

export function CurrentChapter({
  label = 'South Korea',
  description = 'A new place, a different rhythm, and another chapter still being written.',
  location = 'South Korea',
}: CurrentChapterProps) {
  return (
    <section className="py-14 sm:py-18 md:py-24 border-t border-border-subtle bg-home-bg">
      <div className="mx-auto max-w-4xl px-6 sm:px-8 md:px-12">
        
        <ScrollReveal className="relative rounded-2xl border border-border/80 bg-home-elevated p-6 sm:p-10 md:p-12 shadow-medium">
          <div className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 text-[10px] font-sans font-medium uppercase tracking-widest text-background shadow-sm">
            <Bookmark className="h-3 w-3" />
            <span>Present Chapter</span>
          </div>

          <div className="pt-2 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[11px] font-sans font-medium tracking-widest uppercase text-accent flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {location}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground font-normal">
                  {label || 'South Korea'}
                </h2>
              </div>

              <span className="text-xs italic text-foreground-faint font-sans">
                Still becoming
              </span>
            </div>

            <p className="text-base sm:text-lg text-foreground-muted leading-relaxed font-sans border-l-2 border-accent/40 pl-4 py-1 italic">
              &ldquo;{description || 'Continuing undergraduate studies, exploring new rhythms, and writing quiet observations of life in between.'}&rdquo;
            </p>

            <div className="pt-3 flex items-center justify-between text-xs text-foreground-faint font-sans border-t border-border/40">
              <span className="flex items-center gap-1.5 text-accent font-medium">
                <Sparkles className="h-3.5 w-3.5" />
                Active chapter in progress
              </span>
              <span>Seoul & Incheon</span>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  )
}
