'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'

export function ClosingThought() {
  return (
    <section className="py-20 md:py-28 border-t border-border/60 bg-background-elevated/40 text-center">
      <div className="mx-auto max-w-2xl px-6 md:px-8 space-y-6">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent mx-auto"
        >
          <BookOpen className="h-4 w-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-3"
        >
          <h2 className="font-display text-2xl sm:text-3xl text-foreground font-normal">
            Every page is an ongoing story.
          </h2>
          <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed font-sans max-w-md mx-auto">
            Explore the complete chapters, read stanzas written across years, or browse the notebook observations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="pt-4 flex flex-wrap justify-center gap-4 text-xs font-medium uppercase tracking-wider font-sans"
        >
          <Link
            href="/journey"
            className="rounded-full bg-accent px-5 py-2.5 text-background hover:bg-accent/90 transition-all shadow-sm"
          >
            Read the Journey
          </Link>
          <Link
            href="/poetry"
            className="rounded-full border border-border bg-background px-5 py-2.5 text-foreground hover:bg-background-elevated transition-all"
          >
            Read Poetry
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
