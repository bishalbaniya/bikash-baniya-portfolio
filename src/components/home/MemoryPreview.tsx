import React from 'react'
import Link from 'next/link'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'
import { MemoryPhoto } from '@/components/media/MemoryPhoto'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import type { Memory } from '@/lib/types/database'

interface MemoryPreviewProps {
  memories: Memory[]
}

export function MemoryPreview({ memories }: MemoryPreviewProps) {
  const selectedMemories = memories.slice(0, 3)

  if (selectedMemories.length === 0) return null

  const [leadMemory, secondMemory, thirdMemory] = selectedMemories

  return (
    <section className="py-24 sm:py-32 md:py-40 border-t border-border-subtle bg-home-bg">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 md:px-12 space-y-16">
        
        {/* Section Header */}
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-border/60 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-sans font-medium tracking-[0.25em] uppercase text-accent">
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Photograph Desk</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-foreground font-normal tracking-tight">
              Photographs preserved across years.
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-accent hover:text-foreground font-medium transition-colors font-sans border-b border-accent/40 pb-0.5 hover:border-foreground self-start sm:self-auto"
          >
            <span>Open photograph archive</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </ScrollReveal>

        {/* Desk Photograph Arrangement (Varied angles and depths) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Main Landscape Memory Frame */}
          {leadMemory && (
            <ScrollReveal className="md:col-span-7">
              <div className="transform md:rotate-[-1.5deg] hover:rotate-0 transition-transform duration-500 shadow-photo rounded-md bg-white p-2">
                <MemoryPhoto
                  src={leadMemory.image}
                  alt={leadMemory.title || 'Memory fragment'}
                  aspectRatio="golden"
                  caption={leadMemory.title || leadMemory.description || undefined}
                  location={leadMemory.location || undefined}
                  date={leadMemory.date ? new Date(leadMemory.date).getFullYear().toString() : undefined}
                />
              </div>
            </ScrollReveal>
          )}

          {/* Secondary Stacked Desk Photos */}
          <div className="md:col-span-5 space-y-8">
            {secondMemory && (
              <ScrollReveal
                delay={100}
                className="max-w-sm md:ml-auto transform md:rotate-[1.8deg] hover:rotate-0 transition-transform duration-500 shadow-photo rounded-md bg-white p-2"
              >
                <MemoryPhoto
                  src={secondMemory.image}
                  alt={secondMemory.title || 'Memory fragment'}
                  aspectRatio="landscape"
                  caption={secondMemory.title || undefined}
                  location={secondMemory.location || undefined}
                />
              </ScrollReveal>
            )}

            {thirdMemory && (
              <ScrollReveal
                delay={180}
                className="max-w-xs transform md:rotate-[-2.2deg] hover:rotate-0 transition-transform duration-500 shadow-photo rounded-md bg-white p-2"
              >
                <MemoryPhoto
                  src={thirdMemory.image}
                  alt={thirdMemory.title || 'Memory fragment'}
                  aspectRatio="portrait"
                  caption={thirdMemory.title || undefined}
                  location={thirdMemory.location || undefined}
                />
              </ScrollReveal>
            )}
          </div>

        </div>

      </div>
    </section>
  )
}
