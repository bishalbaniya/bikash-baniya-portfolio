'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MemoryPhoto } from '@/components/media/MemoryPhoto'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { getMediaUrl } from '@/lib/media'
import type { JourneyEntries } from '@/lib/cms-types'
import { MapPin, Calendar, GraduationCap, Quote } from 'lucide-react'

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

  /* ----------------------------------------------------
     ARCHETYPE 1: Text & Memoir Focused
     Generous narrative stanzas with a small intimate photograph
  ---------------------------------------------------- */
  if (archetype === 'text-focused') {
    return (
      <motion.article
        id={entry.slug}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative py-16 md:py-24 border-t border-border/50 first:border-t-0 scroll-mt-24"
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-start">
            <div className={`space-y-6 ${imageUrl ? 'md:col-span-8' : 'md:col-span-12'}`}>
              
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-wider uppercase text-accent font-sans">
                <span className="font-semibold">{chapterTitle}</span>
                {entry.yearLabel && (
                  <span className="inline-flex items-center gap-1 text-foreground-muted">
                    <Calendar className="h-3 w-3" />
                    {entry.yearLabel}
                  </span>
                )}
                {entry.location && (
                  <span className="inline-flex items-center gap-1 text-foreground-muted">
                    <MapPin className="h-3 w-3" />
                    {entry.location}
                  </span>
                )}
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground font-normal tracking-tight">
                {entry.title}
              </h2>

              {entry.summary && (
                <blockquote className="text-lg sm:text-xl font-display italic text-foreground-muted border-l-2 border-accent/40 pl-5 py-1">
                  &ldquo;{entry.summary}&rdquo;
                </blockquote>
              )}

              {entry.story && (
                <div className="text-base text-foreground-muted leading-relaxed font-sans space-y-4">
                  <CMSRichText data={entry.story} />
                </div>
              )}

              {entry.institution && (
                <div className="pt-2 flex items-center gap-2 text-xs text-foreground-faint font-sans">
                  <GraduationCap className="h-3.5 w-3.5 text-accent" />
                  <span>{entry.institution}</span>
                </div>
              )}
            </div>

            {imageUrl && (
              <div className="md:col-span-4 md:pt-4">
                <div className="transform md:rotate-1 hover:rotate-0 transition-transform duration-500 max-w-xs mx-auto md:mr-0">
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

        </div>
      </motion.article>
    )
  }

  /* ----------------------------------------------------
     ARCHETYPE 2: Image & Memory Focused
     Dominant archival photograph with story alongside
  ---------------------------------------------------- */
  if (archetype === 'image-focused') {
    return (
      <motion.article
        id={entry.slug}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative py-16 md:py-24 border-t border-border/50 first:border-t-0 scroll-mt-24"
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-center">
            {imageUrl ? (
              <div className="md:col-span-7">
                <div className="transform md:-rotate-1 hover:rotate-0 transition-transform duration-500">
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

            <div className={`space-y-6 ${imageUrl ? 'md:col-span-5' : 'md:col-span-12'}`}>
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-wider uppercase text-accent font-sans">
                <span className="font-semibold">{chapterTitle}</span>
                {entry.yearLabel && <span>· {entry.yearLabel}</span>}
                {entry.location && <span>· {entry.location}</span>}
              </div>

              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground font-normal">
                {entry.title}
              </h2>

              {entry.summary && (
                <p className="text-base font-display italic text-foreground-muted">
                  {entry.summary}
                </p>
              )}

              {entry.story && (
                <div className="text-sm sm:text-base text-foreground-muted leading-relaxed font-sans space-y-3">
                  <CMSRichText data={entry.story} />
                </div>
              )}
            </div>
          </div>

        </div>
      </motion.article>
    )
  }

  /* ----------------------------------------------------
     ARCHETYPE 3: Quote & Milestone Centered
     Quote at the center, followed by academic milestone & story
  ---------------------------------------------------- */
  return (
    <motion.article
      id={entry.slug}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative py-16 md:py-24 border-t border-border/50 first:border-t-0 scroll-mt-24"
    >
      <div className="mx-auto max-w-4xl px-6 sm:px-8 md:px-12 text-center md:text-left space-y-8">
        
        <div className="flex items-center justify-center md:justify-start gap-3 text-xs font-medium tracking-wider uppercase text-accent font-sans">
          <Quote className="h-3.5 w-3.5" />
          <span>{chapterTitle} · {entry.yearLabel}</span>
          {entry.location && <span className="text-foreground-faint">({entry.location})</span>}
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground font-normal tracking-tight">
            {entry.title}
          </h2>

          {entry.summary && (
            <p className="font-display text-xl sm:text-2xl text-foreground-muted italic max-w-2xl mx-auto md:mx-0">
              &ldquo;{entry.summary}&rdquo;
            </p>
          )}
        </div>

        {imageUrl && (
          <div className="pt-2 max-w-md mx-auto md:mx-0">
            <MemoryPhoto
              src={imageUrl}
              alt={entry.title}
              aspectRatio="landscape"
              caption={entry.title}
              location={entry.location || undefined}
            />
          </div>
        )}

        {entry.story && (
          <div className="text-base text-foreground-muted leading-relaxed font-sans max-w-2xl pt-2">
            <CMSRichText data={entry.story} />
          </div>
        )}

        {entry.academicResult && entry.academicResult.label && entry.academicResult.value && (
          <div className="rounded-lg border border-border/80 bg-background-elevated p-4 max-w-xs text-center shadow-soft mx-auto md:mx-0">
            <p className="text-xs text-foreground-muted font-sans">{entry.academicResult.label}</p>
            <p className="mt-1 text-lg font-display font-medium text-accent">{entry.academicResult.value}</p>
          </div>
        )}

      </div>
    </motion.article>
  )
}
