import React from 'react'
import { MemoryPhoto } from '@/components/media/MemoryPhoto'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { getMediaUrl } from '@/lib/media'
import type { JourneyEntries } from '@/lib/cms-types'
import { MapPin, GraduationCap, Quote } from 'lucide-react'

export type JourneyChapterProps = {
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
  const archetype = index % 3 === 0 ? 'text-focused' : index % 3 === 1 ? 'image-focused' : 'quote-focused'
  const yearText = entry.yearLabel || 'Milestone'

  /* ----------------------------------------------------
     ARCHETYPE 1: Text & Memoir Focused
  ---------------------------------------------------- */
  if (archetype === 'text-focused') {
    return (
      <ScrollReveal
        id={entry.slug}
        className="relative pl-10 md:pl-16 scroll-mt-28"
      >
        {/* Connected Milestone Dot */}
        <div className="absolute -left-[9px] md:-left-[9px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-journey-bg shadow-sm">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
        </div>

        <article className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-sans font-medium tracking-wider uppercase text-accent">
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

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-journey-text font-normal tracking-tight">
            {entry.title}
          </h2>

          {entry.summary && (
            <blockquote className="text-lg sm:text-xl font-display italic text-journey-muted border-l-2 border-accent/40 pl-5 py-1">
              &ldquo;{entry.summary}&rdquo;
            </blockquote>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start pt-2">
            <div className={`space-y-4 text-base text-journey-muted leading-relaxed font-sans ${imageUrl ? 'md:col-span-8' : 'md:col-span-12'}`}>
              {entry.story && <CMSRichText data={entry.story} />}

              {entry.institution && (
                <div className="pt-2 flex items-center gap-2 text-xs text-foreground-faint font-sans">
                  <GraduationCap className="h-3.5 w-3.5 text-accent" />
                  <span>{entry.institution}</span>
                </div>
              )}
            </div>

            {imageUrl && (
              <div className="md:col-span-4">
                <div className="transform md:rotate-1 hover:rotate-0 transition-transform duration-500 max-w-xs">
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
          </div>
        </article>
      </ScrollReveal>
    )
  }

  /* ----------------------------------------------------
     ARCHETYPE 2: Image & Memory Focused
  ---------------------------------------------------- */
  if (archetype === 'image-focused') {
    return (
      <ScrollReveal
        id={entry.slug}
        className="relative pl-10 md:pl-16 scroll-mt-28"
      >
        {/* Connected Milestone Dot */}
        <div className="absolute -left-[9px] md:-left-[9px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-journey-bg shadow-sm">
          <span className="h-2 w-2 rounded-full bg-accent" />
        </div>

        <article className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-sans font-medium tracking-wider uppercase text-accent">
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-semibold text-accent border border-accent/20">
              {yearText}
            </span>
            <span>{chapterTitle}</span>
            {entry.location && <span>· {entry.location}</span>}
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-journey-text font-normal">
            {entry.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center pt-2">
            {imageUrl ? (
              <div className="md:col-span-7">
                <div className="transform md:-rotate-1 hover:rotate-0 transition-transform duration-500 shadow-photo rounded-md bg-white p-2">
                  <MemoryPhoto
                    src={imageUrl}
                    alt={entry.title}
                    aspectRatio="golden"
                    caption={entry.title}
                    location={entry.location || undefined}
                    date={entry.yearLabel || undefined}
                  />
                </div>
              </div>
            ) : null}

            <div className={`space-y-4 ${imageUrl ? 'md:col-span-5' : 'md:col-span-12'}`}>
              {entry.summary && (
                <p className="text-base font-display italic text-journey-muted">
                  {entry.summary}
                </p>
              )}

              {entry.story && (
                <div className="text-sm sm:text-base text-journey-muted leading-relaxed font-sans space-y-3">
                  <CMSRichText data={entry.story} />
                </div>
              )}
            </div>
          </div>
        </article>
      </ScrollReveal>
    )
  }

  /* ----------------------------------------------------
     ARCHETYPE 3: Quote & Milestone Centered
  ---------------------------------------------------- */
  return (
    <ScrollReveal
      id={entry.slug}
      className="relative pl-10 md:pl-16 scroll-mt-28"
    >
      {/* Connected Milestone Dot */}
      <div className="absolute -left-[9px] md:-left-[9px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent bg-journey-bg shadow-sm">
        <span className="h-2 w-2 rounded-full bg-accent" />
      </div>

      <article className="space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-sans font-medium tracking-wider uppercase text-accent">
          <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-semibold text-accent border border-accent/20">
            {yearText}
          </span>
          <span className="inline-flex items-center gap-1">
            <Quote className="h-3 w-3" />
            {chapterTitle}
          </span>
          {entry.location && <span className="text-foreground-faint">({entry.location})</span>}
        </div>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-journey-text font-normal tracking-tight">
          {entry.title}
        </h2>

        {entry.summary && (
          <p className="font-display text-xl sm:text-2xl text-journey-muted italic border-l-2 border-accent/40 pl-5 py-1">
            &ldquo;{entry.summary}&rdquo;
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-2">
          {entry.story && (
            <div className={`text-base text-journey-muted leading-relaxed font-sans ${imageUrl ? 'md:col-span-7' : 'md:col-span-12'}`}>
              <CMSRichText data={entry.story} />
            </div>
          )}

          {imageUrl && (
            <div className="md:col-span-5">
              <MemoryPhoto
                src={imageUrl}
                alt={entry.title}
                aspectRatio="landscape"
                caption={entry.title}
                location={entry.location || undefined}
              />
            </div>
          )}
        </div>

        {entry.academicResult && entry.academicResult.label && entry.academicResult.value && (
          <div className="rounded-lg border border-border/80 bg-journey-elevated p-4 max-w-xs shadow-soft">
            <p className="text-xs text-journey-muted font-sans">{entry.academicResult.label}</p>
            <p className="mt-1 text-lg font-display font-medium text-accent">{entry.academicResult.value}</p>
          </div>
        )}
      </article>
    </ScrollReveal>
  )
}
