'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Bookmark, Sparkles } from 'lucide-react'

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
    <section className="py-20 md:py-28 border-t border-border/60">
      <div className="mx-auto max-w-3xl px-6 md:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-xl border border-border/80 bg-background-elevated p-8 md:p-12 shadow-soft"
        >
          {/* Subtle bookmark tag */}
          <div className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-background font-sans shadow-sm">
            <Bookmark className="h-3 w-3" />
            <span>Current Chapter</span>
          </div>

          <div className="pt-2 space-y-6">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase text-foreground-faint">
                Status · {location}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground font-normal">
                {label || 'South Korea'}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-foreground-muted leading-relaxed font-sans border-l-2 border-accent/40 pl-4 py-1 italic">
              &ldquo;{description || 'Continuing undergraduate studies, exploring new rhythms, and writing the quiet observations of life in between.'}&rdquo;
            </p>

            <div className="pt-4 flex items-center justify-between text-[11px] text-foreground-faint font-sans border-t border-border/40">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-accent" />
                Still being written
              </span>
              <span>Updated from South Korea</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
