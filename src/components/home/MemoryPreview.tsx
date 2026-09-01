'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'
import { MemoryImage } from '@/components/common/MemoryImage'
import type { Memory } from '@/lib/types/database'

interface MemoryPreviewProps {
  memories: Memory[]
}

export function MemoryPreview({ memories }: MemoryPreviewProps) {
  const selectedMemories = memories.slice(0, 3)

  if (selectedMemories.length === 0) return null

  return (
    <section className="py-20 md:py-28 border-t border-border/60 bg-background-elevated/20">
      <div className="mx-auto max-w-5xl px-6 md:px-8 space-y-12">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border/60 pb-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-accent font-sans">
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Archival Fragments</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl text-foreground font-normal">
              Photographs & Preserved Moments
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-foreground-muted hover:text-foreground font-medium transition-colors font-sans"
          >
            <span>View full archive</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {selectedMemories.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
            >
              <MemoryImage
                src={item.image}
                alt={item.title || 'Memory fragment'}
                aspectRatio="portrait"
                caption={item.title || item.description || undefined}
                location={item.location || undefined}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
