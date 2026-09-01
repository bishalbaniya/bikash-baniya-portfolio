import React from 'react'
import Link from 'next/link'
import { ArrowRight, Footprints } from 'lucide-react'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import type { JourneyEntry } from '@/lib/types/database'

interface JourneyPreviewProps {
  entries: JourneyEntry[]
}

export function JourneyPreview({ entries }: JourneyPreviewProps) {
  const selectedEntries = entries.slice(0, 3)

  return (
    <section className="py-24 sm:py-32 md:py-40 border-t border-border-subtle bg-home-subtle/50">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12 space-y-16">
        
        {/* Section Header */}
        <ScrollReveal className="max-w-xl space-y-3">
          <div className="inline-flex items-center gap-2 text-[11px] font-sans font-medium tracking-[0.25em] uppercase text-accent">
            <Footprints className="h-3.5 w-3.5" />
            <span>Path & Waypoints</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground font-normal tracking-tight">
            Footsteps across chapters.
          </h2>
          <p className="text-sm sm:text-base text-foreground-muted font-sans leading-relaxed">
            From the quiet hills of Manahari to classrooms across borders.
          </p>
        </ScrollReveal>

        {/* Connected Path Flow */}
        <div className="relative pl-6 md:pl-10 space-y-12 md:space-y-16 before:absolute before:left-2 md:before:left-3 before:top-3 before:bottom-3 before:w-[1.5px] before:bg-gradient-to-b before:from-accent/60 before:via-accent/30 before:to-transparent">
          {selectedEntries.map((item, index) => (
            <ScrollReveal
              key={item.id || item.slug}
              delay={index * 90}
              className="relative"
            >
              {/* Stepping Node Dot */}
              <span className="absolute -left-6 md:-left-10 top-2 flex h-4 w-4 md:h-5 md:w-5 -translate-x-[3px] md:-translate-x-[4px] items-center justify-center rounded-full bg-home-bg border-2 border-accent shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>

              <article className="group space-y-2.5 rounded-xl border border-border/60 bg-home-elevated p-6 sm:p-8 shadow-soft transition-all duration-300 hover:border-accent/40 hover:shadow-medium">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-lg font-medium text-accent">
                    {item.year || `Chapter 0${index + 1}`}
                  </span>
                  {item.location && (
                    <span className="text-xs font-sans text-foreground-faint">
                      {item.location}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl sm:text-3xl text-foreground font-normal group-hover:text-accent transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-base text-foreground-muted leading-relaxed font-sans line-clamp-3">
                  {item.short_story || item.full_story}
                </p>

                <div className="pt-2">
                  <Link
                    href={item.slug ? `/journey#${item.slug}` : '/journey'}
                    className="inline-flex items-center gap-1.5 text-xs text-accent hover:text-foreground font-medium font-sans uppercase tracking-wider transition-colors"
                  >
                    <span>Read this waypoint</span>
                    <ArrowRight className="h-3 w-3 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Section Navigation Link */}
        <ScrollReveal className="pt-4 flex justify-end">
          <Link
            href="/journey"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent hover:text-foreground font-medium font-sans transition-colors border-b border-accent/40 pb-0.5 hover:border-foreground"
          >
            <span>Explore all journey chapters</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </ScrollReveal>

      </div>
    </section>
  )
}
