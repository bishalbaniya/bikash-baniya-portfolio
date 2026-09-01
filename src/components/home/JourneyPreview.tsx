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
    <section className="py-14 sm:py-18 md:py-24 border-t border-border-subtle bg-home-subtle/40">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12 space-y-12">
        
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
              className="relative"
            >
              {/* Milestone Waypoint Dot */}
              <span className="absolute -left-6 md:-left-10 top-2 flex h-4 w-4 md:h-5 md:w-5 -translate-x-[3px] md:-translate-x-[4px] items-center justify-center rounded-full bg-home-bg border-2 border-accent shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>

              <article className="group space-y-2 rounded-xl border border-border/60 bg-home-elevated p-5 sm:p-6 shadow-soft transition-all duration-200 hover:border-accent/40 hover:shadow-medium">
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

                <h3 className="font-display text-2xl text-foreground font-normal group-hover:text-accent transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-foreground-muted leading-relaxed font-sans line-clamp-2">
                  {item.short_story || item.full_story}
                </p>

                <div className="pt-1">
                  <Link
                    href={item.slug ? `/journey#${item.slug}` : '/journey'}
                    prefetch={true}
                    className="inline-flex items-center gap-1.5 text-xs text-accent hover:text-foreground font-medium font-sans uppercase tracking-wider transition-colors"
                  >
                    <span>Read this chapter</span>
                    <ArrowRight className="h-3 w-3 transform group-hover:translate-x-1 transition-transform" />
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
