'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MemoryImage } from '@/components/common/MemoryImage'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { getMediaUrl, getMediaAlt } from '@/lib/media'
import type { JourneyEntries } from '@/lib/cms-types'
import { MapPin, Calendar, GraduationCap } from 'lucide-react'

type JourneyChapterProps = {
  entry: JourneyEntries
  index?: number
}

const chapterLabels: Record<string, string> = {
  'manahari': 'Chapter I · Origins',
  'school-years': 'Chapter II · School Days',
  'growing-years': 'Chapter III · Growing Up',
  'leaving-home': 'Chapter IV · The Threshold',
  'south-korea': 'Chapter V · South Korea',
  'still-writing': 'Chapter VI · Still Writing',
}

export function JourneyChapter({ entry, index = 0 }: JourneyChapterProps) {
  const chapterTitle = chapterLabels[entry.chapter] || `Chapter ${index + 1}`
  const imageUrl = getMediaUrl(entry.primaryImage)
  const imageAlt = getMediaAlt(entry.primaryImage) || entry.title

  return (
    <motion.article
      id={entry.slug}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative py-16 md:py-24 border-t border-border/60 first:border-t-0 scroll-mt-24"
    >
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        
        {/* Chapter Header */}
        <div className="space-y-3 mb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-wider uppercase text-accent font-sans">
            <span>{chapterTitle}</span>
            {entry.yearLabel && (
              <>
                <span className="text-foreground-faint">·</span>
                <span className="inline-flex items-center gap-1 text-foreground-muted">
                  <Calendar className="h-3 w-3" />
                  {entry.yearLabel}
                </span>
              </>
            )}
            {entry.location && (
              <>
                <span className="text-foreground-faint">·</span>
                <span className="inline-flex items-center gap-1 text-foreground-muted">
                  <MapPin className="h-3 w-3" />
                  {entry.location}
                </span>
              </>
            )}
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground font-normal tracking-tight">
            {entry.title}
          </h2>
        </div>

        {/* Chapter Content & Media */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
          
          <div className={`space-y-6 ${imageUrl ? 'md:col-span-7' : 'md:col-span-12'}`}>
            {entry.summary && (
              <p className="text-base sm:text-lg text-foreground font-display italic leading-relaxed border-l-2 border-accent/40 pl-4 py-0.5">
                {entry.summary}
              </p>
            )}

            {entry.story && (
              <div className="text-sm sm:text-base text-foreground-muted leading-relaxed font-sans space-y-4">
                <CMSRichText data={entry.story} />
              </div>
            )}

            {entry.institution && (
              <div className="pt-2 flex items-center gap-2 text-xs text-foreground-faint font-sans">
                <GraduationCap className="h-3.5 w-3.5 text-accent" />
                <span>{entry.institution}</span>
              </div>
            )}

            {entry.academicResult && entry.academicResult.label && entry.academicResult.value && (
              <div className="mt-4 rounded-lg border border-border/80 bg-background-elevated p-4 max-w-xs text-center shadow-soft">
                <p className="text-xs text-foreground-muted font-sans">{entry.academicResult.label}</p>
                <p className="mt-1 text-lg font-display font-medium text-accent">{entry.academicResult.value}</p>
              </div>
            )}
          </div>

          {imageUrl && (
            <div className="md:col-span-5 flex justify-center">
              <div className="w-full max-w-sm">
                <MemoryImage
                  src={imageUrl}
                  alt={imageAlt}
                  aspectRatio="portrait"
                  caption={entry.title}
                  location={entry.location || undefined}
                />
              </div>
            </div>
          )}

        </div>

      </div>
    </motion.article>
  )
}
