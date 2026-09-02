'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MemoryPhoto } from '@/components/media/MemoryPhoto'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { ChapterConnections } from '@/components/journey/ChapterConnections'
import { getMediaUrl } from '@/lib/media'
import type { JourneyEntry } from '@/lib/types/database'
import type { JourneyRelatedContent } from '@/lib/queries/journey'
import { MapPin, GraduationCap } from 'lucide-react'

export type JourneyChapterProps = {
  entry: JourneyEntry
  index?: number
  relations?: JourneyRelatedContent
}

const chapterLabels: Record<string, string> = {
  'manahari': 'Chapter I · Origins & Roots',
  'school-years': 'Chapter II · School Days',
  'growing-years': 'Chapter III · Formative Years',
  'leaving-home': 'Chapter IV · The Threshold',
  'south-korea': 'Chapter V · South Korea',
  'still-writing': 'Chapter VI · Continuing Journey',
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const fadeScale = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1 },
}

const dotReveal = {
  hidden: { scale: 0, opacity: 0 },
  visible: { scale: 1, opacity: 1 },
}

export function JourneyChapter({ entry, index = 0, relations }: JourneyChapterProps) {
  const chapterTitle = chapterLabels[entry.chapter] || entry.chapter || `Chapter ${index + 1}`
  const imageUrl = getMediaUrl(entry.cover_image)
  const yearText = entry.year || 'Milestone'
  const isImageLeft = index % 2 === 0
  const rotateDeg = index % 2 === 0 ? '-1deg' : '1deg'

  return (
    <motion.div
      id={entry.slug}
      className="relative pl-10 md:pl-16 scroll-mt-28"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {/* Connected Milestone Dot — animates in on viewport entry */}
      <motion.div
        variants={dotReveal}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -left-[9px] top-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-journey-bg shadow-sm"
      >
        <span className="h-2 w-2 rounded-full bg-accent" />
      </motion.div>

      <article className="overflow-hidden">
        
        {/* Floating Photo Block — animates in with fade+scale */}
        {imageUrl && (
          <motion.div
            variants={fadeScale}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`mb-6 sm:mb-4 w-full sm:w-[270px] md:w-[310px] ${
              isImageLeft
                ? 'sm:float-left sm:mr-8 sm:mt-0'
                : 'sm:float-right sm:ml-8 sm:mt-0'
            }`}
          >
            <div
              style={{ transform: `rotate(${rotateDeg})` }}
              className="hover:!rotate-0 hover:!scale-[1.02] transition-all duration-500 ease-out data-cursor-image"
              data-cursor="image"
            >
              <MemoryPhoto
                src={imageUrl}
                alt={entry.title}
                aspectRatio="portrait"
                caption={entry.title}
                location={entry.location || undefined}
                date={entry.year || undefined}
              />
            </div>
          </motion.div>
        )}

        {/* Chapter Waypoint & Period Header — fades up */}
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3 text-xs font-sans font-medium tracking-wider uppercase text-accent mb-2">
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-semibold text-accent border border-accent/20">
              {yearText}
            </span>
            <span>{chapterTitle}</span>
            {entry.location && (
              <span className="inline-flex items-center gap-1 text-journey-muted">
                <MapPin className="h-3 w-3" />
                {entry.location}
              </span>
            )}
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] text-journey-text font-normal tracking-tight leading-[1.2] mb-4">
            {entry.title}
          </h2>

          {/* Editorial Text Flow */}
          <div className="text-journey-muted font-sans text-sm sm:text-base leading-relaxed space-y-4">
            
            {entry.short_story && (
              <p className="text-base sm:text-lg font-display italic text-journey-text">
                &ldquo;{entry.short_story}&rdquo;
              </p>
            )}

            {entry.full_story && (
              <div className="space-y-4 text-journey-text/90">
                <CMSRichText data={entry.full_story} />
              </div>
            )}

            {entry.institution && (
              <div className="pt-2 flex items-center gap-2 text-xs text-foreground-faint font-sans">
                <GraduationCap className="h-3.5 w-3.5 text-accent" />
                <span>{entry.institution}</span>
              </div>
            )}

            {entry.academic_result_label && entry.academic_result_value && (
              <div className="mt-4 rounded-lg border border-[#C9C3B9] bg-journey-elevated p-3.5 max-w-xs shadow-soft">
                <p className="text-xs text-journey-muted font-sans">{entry.academic_result_label}</p>
                <p className="text-base font-display font-medium text-accent">{entry.academic_result_value}</p>
              </div>
            )}

            {/* Related content connections */}
            {relations && <ChapterConnections relations={relations} />}

          </div>
        </motion.div>

      </article>
    </motion.div>
  )
}
