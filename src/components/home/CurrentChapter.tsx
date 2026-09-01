'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Bookmark, Sparkles, MapPin } from 'lucide-react'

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
    <section className="py-20 sm:py-28 md:py-36 border-t border-border/50">
      <div className="mx-auto max-w-4xl px-6 sm:px-8 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl border border-border/80 bg-background-elevated p-8 sm:p-12 md:p-14 shadow-medium"
        >
          {/* Subtle bookmark tag */}
          <div className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 text-[10px] font-medium uppercase tracking-widest text-background font-sans shadow-sm">
            <Bookmark className="h-3 w-3" />
            <span>Present Journal Entry</span>
          </div>

          <div className="pt-2 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[11px] font-medium tracking-widest uppercase text-accent font-sans flex items-center gap-1">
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

            <p className="text-base sm:text-lg text-foreground-muted leading-relaxed font-sans border-l-2 border-accent/40 pl-5 py-1 italic">
              &ldquo;{description || 'Continuing undergraduate studies, exploring new rhythms, and writing the quiet observations of life in between.'}&rdquo;
            </p>

            <div className="pt-4 flex items-center justify-between text-xs text-foreground-faint font-sans border-t border-border/40">
              <span className="flex items-center gap-1.5 text-accent font-medium">
                <Sparkles className="h-3.5 w-3.5" />
                Active chapter in progress
              </span>
              <span>Seoul & Incheon</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
