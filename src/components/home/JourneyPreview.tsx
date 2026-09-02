import React from 'react'
import Link from 'next/link'
import { ArrowRight, Compass } from 'lucide-react'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import type { JourneyEntry } from '@/lib/types/database'

interface JourneyPreviewProps {
  entries: JourneyEntry[]
}

export function JourneyPreview({ entries }: JourneyPreviewProps) {
  const selectedEntries = entries.slice(0, 3)

  return (
    <section className="pt-4 pb-12 sm:pt-6 sm:pb-14 md:pt-8 md:pb-16 bg-home-subtle/50">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12 space-y-8">
        
        {/* Section Header */}
        <ScrollReveal className="max-w-xl space-y-2">
          <div className="inline-flex items-center gap-2 text-[11px] font-sans font-medium tracking-[0.25em] uppercase text-accent">
            <Compass className="h-3.5 w-3.5" />
            <span>Path & Milestones</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground font-normal tracking-tight">
            Footsteps across chapters.
          </h2>
        </ScrollReveal>

        {/* Connected Path Flow */}
        <div className="relative pl-6 md:pl-10 space-y-8 md:space-y-10 before:absolute before:left-2 md:before:left-3 before:top-3 before:bottom-3 before:w-[1.5px] before:bg-gradient-to-b before:from-accent/60 before:via-accent/30 before:to-transparent">
          {selectedEntries.map((item, index) => (
            <ScrollReveal
              key={item.id || item.slug}
              delay={index * 80}
              className="relative group/milestone"
            >
              {/* Milestone Waypoint Dot — glows on card hover */}
              <span className="absolute -left-6 md:-left-10 top-2 flex h-4 w-4 md:h-5 md:w-5 -translate-x-[3px] md:-translate-x-[4px] items-center justify-center rounded-full bg-home-bg border-2 border-accent shadow-sm transition-all duration-300 group-hover/milestone:shadow-[0_0_0_4px_rgba(139,115,85,0.18)] group-hover/milestone:border-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent transition-all duration-300 group-hover/milestone:scale-125" />
              </span>

              <article className="group space-y-2 rounded-xl border border-border/60 bg-home-elevated p-5 sm:p-6 shadow-soft transition-all duration-300 ease-out hover:border-accent/40 hover:shadow-medium hover:-translate-y-1.5" data-cursor="explore">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-base font-medium text-accent">
                    {item.year || `Chapter 0${index + 1}`}
                  </span>
                  {item.location && (
                    <span className="text-xs font-sans text-foreground-faint">
                      {item.location}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl text-foreground font-normal group-hover:text-accent transition-colors duration-200">
                  {item.title}
                </h3>

                <p className="text-sm text-foreground-muted leading-relaxed font-sans line-clamp-2 transition-opacity duration-200 group-hover:opacity-100">
                  {item.short_story || item.full_story}
                </p>

                <div className="pt-1">
                  <Link
                    href={item.slug ? `/journey#${item.slug}` : '/journey'}
                    prefetch={true}
                    className="inline-flex items-center gap-1.5 text-xs text-accent hover:text-foreground font-medium font-sans uppercase tracking-wider transition-colors"
                    aria-label={`Read chapter: ${item.title}`}
                  >
                    <span>Read this chapter</span>
                    <ArrowRight className="h-3 w-3 transform transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* Section Navigation Link */}
        <ScrollReveal className="pt-2 flex justify-end">
          <Link
            href="/journey"
            prefetch={true}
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
