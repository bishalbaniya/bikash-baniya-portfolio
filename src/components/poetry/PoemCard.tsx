'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PoemMeta } from './PoemMeta'
import type { Poem } from '@/lib/types/database'

interface PoemCardProps {
  poem: Poem
  index?: number
}

export function PoemCard({ poem, index = 0 }: PoemCardProps) {
  const isNepali = poem.language === 'ne'

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative border-b border-border/60 py-8 first:pt-0 last:border-b-0 hover:border-accent/40 transition-colors"
    >
      <Link href={`/poetry/${poem.slug}`} className="block space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <PoemMeta
            language={poem.language}
            poemType={poem.poem_type}
            writtenLocation={poem.written_location}
            writtenAt={poem.written_at}
          />

          <span className="font-display text-xs tracking-widest text-accent sm:text-right font-medium">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="space-y-2.5">
          <h2
            className={`text-2xl sm:text-3xl text-foreground font-normal tracking-tight group-hover:text-accent transition-colors ${
              isNepali ? 'font-devanagari font-medium' : 'font-display'
            }`}
          >
            {poem.title}
          </h2>

          {poem.first_line && (
            <p
              className={`text-base sm:text-lg text-foreground-muted leading-relaxed italic ${
                isNepali ? 'font-devanagari' : 'font-display'
              }`}
            >
              &ldquo;{poem.first_line}&rdquo;
            </p>
          )}
        </div>

        <div className="pt-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-accent font-sans group-hover:text-foreground transition-colors">
          <span>Read verse</span>
          <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
        </div>

      </Link>
    </motion.article>
  )
}
