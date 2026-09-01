'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MemoryPhoto } from '@/components/media/MemoryPhoto'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { getMediaUrl } from '@/lib/media'
import type { JourneyEntries } from '@/lib/cms-types'
import { MapPin, Quote, GraduationCap } from 'lucide-react'

export interface OrganicChapterProps {
  entry: JourneyEntries
  index: number
}

const chapterLabels: Record<string, string> = {
  'manahari': 'Chapter I · Origins',
  'school-years': 'Chapter II · School Days',
  'growing-years': 'Chapter III · Growing Up',
  'leaving-home': 'Chapter IV · The Threshold',
  'south-korea': 'Chapter V · South Korea',
  'still-writing': 'Chapter VI · Continuing Chapter',
}

export function OrganicChapter({ entry, index }: OrganicChapterProps) {
  const chapterTitle = chapterLabels[entry.chapter] || `Chapter ${index + 1}`
  const imageUrl = getMediaUrl(entry.primaryImage)
  const archetype = index % 3 === 0 ? 'text-focused' : index % 3 === 1 ? 'image-focused' : 'quote-focused'

  const formattedYear = entry.yearLabel || 'Milestone'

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
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="scroll-mt-28 py-12 md:py-20 border-b border-border/50 last:border-b-0"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-start">
          
          <div className={`space-y-6 ${imageUrl ? 'md:col-span-8' : 'md:col-span-12'}`}>
            <div className="flex items-center gap-3 text-xs font-medium tracking-wider uppercase text-accent font-sans">
              <span className="font-semibold text-sm">{formattedYear}</span>
              {entry.location && (
                <span className="inline-flex items-center gap-1 text-foreground-faint">
                  <MapPin className="h-3 w-3" />
                  {entry.location}
                </span>
              )}
            </div>

            <h2 className="font-display text-3xl sm:text-4xl text-foreground font-normal tracking-tight">
              {entry.title}
            </h2>

            {entry.summary && (
              <blockquote className="font-display text-xl sm:text-2xl text-foreground-muted italic border-l-2 border-accent/40 pl-5 py-1">
                &ldquo;{entry.summary}&rdquo;
              </blockquote>
            )}

            {entry.story && (
              <div className="text-base leading-relaxed text-foreground-muted font-sans space-y-4">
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
                  date={formattedYear}
                />
              </div>
            </div>
          )}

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
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="scroll-mt-28 py-12 md:py-20 border-b border-border/50 last:border-b-0"
      >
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
                  date={formattedYear}
                />
              </div>
            </div>
          ) : (
            <div className="md:col-span-7 h-48 bg-background-elevated rounded-lg border border-border/40" />
          )}

          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3 text-xs font-medium tracking-wider uppercase text-accent font-sans">
              <span className="font-semibold text-sm">{formattedYear}</span>
              {entry.location && <span>· {entry.location}</span>}
            </div>

            <h2 className="font-display text-2xl sm:text-3xl text-foreground font-normal">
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
      </motion.article>
    )
  }

  /* ----------------------------------------------------
     ARCHETYPE 3: Quote & Pivotal Milestone Focused
     Memory quote at the center, followed by reflective stanzas
  ---------------------------------------------------- */
  return (
    <motion.article
      id={entry.slug}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28 py-12 md:py-20 border-b border-border/50 last:border-b-0"
    >
      <div className="max-w-3xl mx-auto space-y-8 text-center md:text-left">
        
        <div className="flex items-center justify-center md:justify-start gap-3 text-xs font-medium tracking-wider uppercase text-accent font-sans">
          <Quote className="h-3.5 w-3.5" />
          <span>{chapterTitle} · {formattedYear}</span>
          {entry.location && <span className="text-foreground-faint">({entry.location})</span>}
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground font-normal tracking-tight">
            {entry.title}
          </h2>

          {entry.summary && (
            <p className="font-display text-xl sm:text-2xl text-foreground-muted italic max-w-2xl mx-auto md:mx-0">
              &ldquo;{entry.summary}&rdquo;
            </p>
          )}
        </div>

        {imageUrl && (
          <div className="pt-4 max-w-md mx-auto md:mx-0">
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
