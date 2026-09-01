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
  const selectedEntries = entries.slice(0, 3)

  return (
    <section className="py-20 sm:py-28 md:py-36 border-t border-border/50 bg-background-elevated/30">
      <div className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12 space-y-16">
        
        {/* Editorial Section Header */}
        <div className="max-w-xl space-y-2">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.25em] uppercase text-accent font-sans">
            <Compass className="h-3.5 w-3.5" />
            <span>Waypoints · Footsteps</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground font-normal tracking-tight">
            Chapters shaped across hills and borders.
          </h2>
        </div>

        {/* Organic Asymmetric Timeline Stagger */}
        <div className="space-y-12 md:space-y-16">
          {selectedEntries.map((item, index) => {
            const isOffset = index % 2 === 1

            return (
              <motion.div
                key={item.id || item.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`flex flex-col ${
                  isOffset ? 'md:ml-auto md:max-w-xl' : 'md:mr-auto md:max-w-xl'
                }`}
              >
                <article className="group relative border-l-2 border-accent/30 pl-6 py-2 space-y-3 transition-colors hover:border-accent">
                  <div className="flex items-center gap-3 text-xs text-accent font-sans font-medium tracking-wider uppercase">
                    <span>{item.year || 'Milestone'}</span>
                    {item.location && <span className="text-foreground-faint">· {item.location}</span>}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-foreground font-medium group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-foreground-muted leading-relaxed font-sans">
                    {item.short_story || item.full_story}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={item.slug ? `/journey#${item.slug}` : '/journey'}
                      className="inline-flex items-center gap-1.5 text-xs text-accent hover:text-foreground font-medium font-sans uppercase tracking-wider transition-colors"
                    >
                      <span>Read this chapter</span>
                      <ArrowRight className="h-3 w-3 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </article>
              </motion.div>
            )
          })}
        </div>

        {/* Footnote Link */}
        <div className="pt-8 border-t border-border/50 flex justify-end">
          <Link
            href="/journey"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-foreground-muted hover:text-foreground font-medium font-sans transition-colors border-b border-border/70 pb-0.5 hover:border-foreground"
          >
            <span>Explore complete journey archive</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

      </div>
    </section>
  )
}
