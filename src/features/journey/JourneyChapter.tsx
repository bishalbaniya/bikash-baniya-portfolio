import React from 'react'
import { MemoryPhoto } from '@/components/media/MemoryPhoto'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { getMediaUrl } from '@/lib/media'
import type { JourneyEntries } from '@/lib/cms-types'
import { MapPin, GraduationCap } from 'lucide-react'

export type JourneyChapterProps = {
  entry: JourneyEntries
  index?: number
}

const chapterLabels: Record<string, string> = {
  'manahari': 'Chapter I · Origins & Roots',
  'school-years': 'Chapter II · School Days',
  'growing-years': 'Chapter III · Formative Years',
  'leaving-home': 'Chapter IV · The Threshold',
  'south-korea': 'Chapter V · South Korea',
  'still-writing': 'Chapter VI · Continuing Journey',
}

export function JourneyChapter({ entry, index = 0 }: JourneyChapterProps) {
  const chapterTitle = chapterLabels[entry.chapter] || `Chapter ${index + 1}`
  const imageUrl = getMediaUrl(entry.primaryImage)
  const yearText = entry.yearLabel || 'Milestone'
  const isImageLeft = index % 2 === 0
  const rotateDeg = index % 2 === 0 ? '-1deg' : '1deg'

  return (
    <ScrollReveal
      id={entry.slug}
      className="relative pl-10 md:pl-16 scroll-mt-28"
    >
      {/* Connected Milestone Dot Along Continuous Spine */}
      <div className="absolute -left-[9px] top-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-journey-bg shadow-sm">
        <span className="h-2 w-2 rounded-full bg-accent" />
      </div>

      <article className="overflow-hidden">
        
        {/* Floating Photo Block aligned at the top level near the chapter heading */}
        {imageUrl && (
          <div
            className={`mb-6 sm:mb-4 w-full sm:w-[280px] md:w-[320px] ${
              isImageLeft
                ? 'sm:float-left sm:mr-8 sm:mt-1'
                : 'sm:float-right sm:ml-8 sm:mt-1'
            }`}
          >
            <div
              style={{ transform: `rotate(${rotateDeg})` }}
              className="hover:!rotate-0 transition-transform duration-500 shadow-photo rounded-md bg-[#FCFBF8] p-2 border border-[#C9C3B9]"
            >
              <MemoryPhoto
                src={imageUrl}
                alt={entry.title}
                aspectRatio="portrait"
                caption={entry.title}
                location={entry.location || undefined}
                date={entry.yearLabel || undefined}
              />
            </div>
          </div>
        )}

        {/* Chapter Waypoint & Period Header */}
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
          
          {entry.summary && (
            <p className="text-base sm:text-lg font-display italic text-journey-text">
              &ldquo;{entry.summary}&rdquo;
            </p>
          )}

          {entry.story && (
            <div className="space-y-4 text-journey-text/90">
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
            <div className="mt-4 rounded-lg border border-[#C9C3B9] bg-journey-elevated p-3.5 max-w-xs shadow-soft">
              <p className="text-xs text-journey-muted font-sans">{entry.academicResult.label}</p>
              <p className="text-base font-display font-medium text-accent">{entry.academicResult.value}</p>
            </div>
          )}

          {/* Chapter Ending Line */}
          <div className="pt-4 text-xs italic font-sans text-journey-muted/80">
            <span>The chapter is still unfolding.</span>
          </div>

        </div>

      </article>
    </ScrollReveal>
  )
}

