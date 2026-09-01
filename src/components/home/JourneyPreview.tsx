'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Compass } from 'lucide-react'
import type { JourneyEntry } from '@/lib/types/database'

interface JourneyPreviewProps {
  entries: JourneyEntry[]
}

export function JourneyPreview({ entries }: JourneyPreviewProps) {
  const selectedEntries = entries.slice(0, 4)

  return (
    <section className="py-20 md:py-28 border-t border-border/60">
      <div className="mx-auto max-w-4xl px-6 md:px-8 space-y-12">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border/60 pb-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-accent font-sans">
              <Compass className="h-3.5 w-3.5" />
              <span>Chapter Milestones</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl text-foreground font-normal">
              Waypoints Along the Journey
            </h2>
          </div>

          <Link
            href="/journey"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-foreground-muted hover:text-foreground font-medium transition-colors font-sans"
          >
            <span>Explore all chapters</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {selectedEntries.map((item, index) => (
            <motion.div
              key={item.id || item.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between rounded-lg border border-border/60 bg-background-elevated p-6 hover:border-accent/40 transition-all hover:shadow-soft"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-medium tracking-wider uppercase text-accent font-sans">
                  <span>{item.year || 'Milestone'}</span>
                  {item.location && <span className="text-foreground-faint">{item.location}</span>}
                </div>

                <h3 className="font-display text-xl text-foreground font-medium group-hover:text-accent transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-foreground-muted leading-relaxed font-sans line-clamp-3">
                  {item.short_story || item.full_story}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border/40 flex justify-end">
                <Link
                  href={item.slug ? `/journey#${item.slug}` : '/journey'}
                  className="inline-flex items-center gap-1 text-[11px] text-accent hover:text-foreground font-medium font-sans transition-colors"
                >
                  <span>Read chapter</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
