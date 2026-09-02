import React from 'react'
import { Bookmark, Sparkles, MapPin } from 'lucide-react'
import { ScrollReveal } from '@/components/common/ScrollReveal'

interface CurrentChapterProps {
  badge?: string | null
  label?: string | null
  description?: string | null
  location?: string | null
  subtitle?: string | null
  status?: string | null
  sublocation?: string | null
}

export function CurrentChapter({
  badge = 'Present Chapter',
  label = 'South Korea',
  description = 'Continuing undergraduate studies, exploring new rhythms, and writing quiet observations of life in between.',
  location = 'South Korea',
  subtitle = 'Still becoming',
  status = 'Active chapter in progress',
  sublocation = 'Seoul & Incheon',
}: CurrentChapterProps) {
  const isDuplicateLocation =
    location && label && location.trim().toLowerCase() === label.trim().toLowerCase()

  return (
    <section className="py-10 sm:py-14 md:py-16 bg-home-bg">
      <div className="mx-auto max-w-4xl px-6 sm:px-8 md:px-12">
        
        <ScrollReveal className="relative rounded-2xl border border-border/80 bg-home-elevated p-6 sm:p-10 md:p-12 shadow-medium">
          {badge && (
            <div className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 text-[10px] font-sans font-medium uppercase tracking-widest text-background shadow-sm">
              <Bookmark className="h-3 w-3" />
              <span>{badge}</span>
            </div>
          )}

          <div className="pt-2 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="space-y-1">
                {location && !isDuplicateLocation && (
                  <span className="text-[11px] font-sans font-medium tracking-widest uppercase text-accent flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {location}
                  </span>
                )}
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground font-normal flex items-center gap-2">
                  {isDuplicateLocation && (
                    <MapPin className="h-5 w-5 text-accent shrink-0" />
                  )}
                  {label || location || 'South Korea'}
                </h2>
              </div>

              {subtitle && (
                <span className="text-xs italic text-foreground-faint font-sans">
                  {subtitle}
                </span>
              )}
            </div>

            {description && (
              <p className="text-base sm:text-lg text-foreground-muted leading-relaxed font-sans border-l-2 border-accent/40 pl-4 py-1 italic">
                &ldquo;{description}&rdquo;
              </p>
            )}

            {(status || sublocation) && (
              <div className="pt-3 flex items-center justify-between text-xs text-foreground-faint font-sans border-t border-border/40">
                {status ? (
                  <span className="flex items-center gap-1.5 text-accent font-medium">
                    <Sparkles className="h-3.5 w-3.5" />
                    {status}
                  </span>
                ) : <span />}
                {sublocation && <span>{sublocation}</span>}
              </div>
            )}
          </div>
        </ScrollReveal>

      </div>
    </section>
  )
}
