'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'
import { MemoryPhoto } from '@/components/media/MemoryPhoto'
import type { Memory } from '@/lib/types/database'

interface MemoryPreviewProps {
  memories: Memory[]
}

export function MemoryPreview({ memories }: MemoryPreviewProps) {
  const selectedMemories = memories.slice(0, 3)

  if (selectedMemories.length === 0) return null

  const [leadMemory, secondMemory, thirdMemory] = selectedMemories

  return (
    <section className="py-20 sm:py-28 md:py-36 border-t border-border/50 bg-background-elevated/40">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 md:px-12 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-border/60 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.25em] uppercase text-accent font-sans">
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Archival Fragments</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground font-normal tracking-tight">
              Photographs from the journey.
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-accent hover:text-foreground font-medium transition-colors font-sans border-b border-accent/40 pb-0.5 hover:border-foreground self-start sm:self-auto"
          >
            <span>Open memory archive</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Asymmetric Memory Collage Composition */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Dominant Archival Photograph */}
          {leadMemory && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-7"
            >
              <div className="transform md:-rotate-1 hover:rotate-0 transition-transform duration-500">
                <MemoryPhoto
                  src={leadMemory.image}
                  alt={leadMemory.title || 'Memory fragment'}
                  aspectRatio="golden"
                  caption={leadMemory.title || leadMemory.description || undefined}
                  location={leadMemory.location || undefined}
                  date={leadMemory.date ? new Date(leadMemory.date).getFullYear().toString() : undefined}
                />
              </div>
            </motion.div>
          )}

          {/* Secondary Stacked Fragments */}
          <div className="md:col-span-5 space-y-8">
            {secondMemory && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-sm md:ml-auto transform md:rotate-1 hover:rotate-0 transition-transform duration-500"
              >
                <MemoryPhoto
                  src={secondMemory.image}
                  alt={secondMemory.title || 'Memory fragment'}
                  aspectRatio="landscape"
                  caption={secondMemory.title || undefined}
                  location={secondMemory.location || undefined}
                />
              </motion.div>
            )}

            {thirdMemory && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xs transform md:-rotate-2 hover:rotate-0 transition-transform duration-500"
              >
                <MemoryPhoto
                  src={thirdMemory.image}
                  alt={thirdMemory.title || 'Memory fragment'}
                  aspectRatio="portrait"
                  caption={thirdMemory.title || undefined}
                  location={thirdMemory.location || undefined}
                />
              </motion.div>
            )}
          </div>

        </div>

      </div>
    </section>
  )
}
