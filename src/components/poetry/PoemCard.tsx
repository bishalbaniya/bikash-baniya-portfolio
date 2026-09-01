'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Play, MapPin, Calendar, Volume2, ArrowRight } from 'lucide-react'
import { LanguageBadge } from './LanguageBadge'
import { CoverImage } from '@/components/media/CoverImage'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { PoemAudioPlayer } from '@/components/audio/PoemAudioPlayer'
import type { Poem } from '@/lib/types/database'

interface PoemCardProps {
  poem: Poem
  index?: number
}

export function PoemCard({ poem, index = 0 }: PoemCardProps) {
  const isNepali = poem.language === 'ne'
  const hasCover = Boolean(poem.cover_image)
  const isOdd = index % 2 === 1
  const [showPlayer, setShowPlayer] = useState(false)
  const formattedNumber = String(index + 1).padStart(2, '0')

  /* ----------------------------------------------------
     Content Block (Title, Stanza / First Line)
  ---------------------------------------------------- */
  const PoemContentBlock = (
    <div className="space-y-3 flex-1">
      <Link
        href={`/poetry/${poem.slug}`}
        prefetch={true}
        className="group/title block space-y-2"
      >
        <h2
          className={`text-2xl sm:text-3xl lg:text-[2.25rem] text-poetry-text font-normal tracking-tight group-hover/title:text-poetry-accent transition-colors ${
            isNepali ? 'font-devanagari font-medium' : 'font-display italic'
          }`}
        >
          {poem.title}
        </h2>

        {poem.first_line && (
          <p
            className={`text-base sm:text-lg text-poetry-muted leading-relaxed italic max-w-xl ${
              isNepali ? 'font-devanagari' : 'font-display'
            }`}
          >
            &ldquo;{poem.first_line}&rdquo;
          </p>
        )}
      </Link>

      {/* Embedded Inline Audio Player when Listen active */}
      {showPlayer && poem.audio_url && (
        <div className="pt-3 max-w-md animate-fade-in">
          <PoemAudioPlayer audioUrl={poem.audio_url} title={poem.title} />
        </div>
      )}
    </div>
  )

  /* ----------------------------------------------------
     Metadata Block (Number, Badge, Location, Action Button)
  ---------------------------------------------------- */
  const PoemMetaBlock = (
    <div className={`space-y-4 shrink-0 sm:w-64 ${isOdd ? 'sm:text-left' : 'sm:text-right'}`}>
      <div className={`flex items-center gap-3 ${isOdd ? 'justify-start' : 'justify-start sm:justify-end'}`}>
        <span className="font-display text-2xl tracking-widest text-poetry-accent font-semibold">
          {formattedNumber}
        </span>
        <LanguageBadge language={poem.language} />
      </div>

      <div className={`space-y-1.5 text-xs text-poetry-muted font-sans ${isOdd ? 'items-start' : 'items-start sm:items-end'}`}>
        {poem.written_location && (
          <p className="flex items-center gap-1.5 text-poetry-muted italic">
            <MapPin className="h-3 w-3 text-poetry-accent" />
            <span>{poem.written_location}</span>
          </p>
        )}

        {poem.written_at && (
          <p className="flex items-center gap-1.5 text-[11px] text-poetry-muted/80">
            <Calendar className="h-3 w-3 text-poetry-accent" />
            <span>{poem.written_at}</span>
          </p>
        )}
      </div>

      {/* Listen / Read Action Button */}
      <div className={`pt-1 flex items-center gap-3 ${isOdd ? 'justify-start' : 'justify-start sm:justify-end'}`}>
        {poem.audio_url ? (
          <button
            type="button"
            onClick={() => setShowPlayer(!showPlayer)}
            className="inline-flex items-center gap-2 rounded-full border border-poetry-accent/40 bg-poetry-bg px-4 py-1.5 text-xs font-sans font-medium uppercase tracking-wider text-poetry-accent hover:border-poetry-accent hover:bg-poetry-accent/10 transition-all shadow-sm cursor-pointer"
          >
            {showPlayer ? <Volume2 className="h-3.5 w-3.5" /> : <Play className="h-3 w-3 fill-current" />}
            <span>{showPlayer ? 'Close Voice' : '▶ Listen'}</span>
          </button>
        ) : (
          <Link
            href={`/poetry/${poem.slug}`}
            prefetch={true}
            className="inline-flex items-center gap-1.5 rounded-full border border-poetry-accent/30 bg-poetry-bg px-4 py-1.5 text-xs font-sans font-medium uppercase tracking-wider text-poetry-accent hover:border-poetry-accent hover:bg-poetry-accent/10 transition-all shadow-sm"
          >
            <span>Read verse</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        )}
      </div>

      {hasCover && poem.cover_image && (
        <div className={`pt-2 hidden sm:block ${isOdd ? 'mr-auto' : 'ml-auto'} w-24`}>
          <div className="overflow-hidden rounded shadow-soft">
            <CoverImage
              src={poem.cover_image}
              alt={poem.title}
              aspectRatio="book"
            />
          </div>
        </div>
      )}
    </div>
  )

  return (
    <ScrollReveal
      delay={index * 50}
      className="py-8 sm:py-10 transition-all rounded-2xl p-6 sm:p-8 md:p-10 bg-poetry-elevated/70 border border-poetry-border/30 hover:border-poetry-border/70 hover:bg-poetry-elevated"
    >
      <article className="relative">
        {/* Mobile View: Vertical Editorial Flow (Title -> Meta/Language -> Excerpt -> Listen) */}
        <div className="flex flex-col sm:hidden space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-xl tracking-widest text-poetry-accent font-semibold">
              {formattedNumber}
            </span>
            <LanguageBadge language={poem.language} />
          </div>

          <Link href={`/poetry/${poem.slug}`} prefetch={true} className="space-y-2 block">
            <h2
              className={`text-2xl text-poetry-text font-normal tracking-tight ${
                isNepali ? 'font-devanagari font-medium' : 'font-display italic'
              }`}
            >
              {poem.title}
            </h2>

            {poem.first_line && (
              <p
                className={`text-sm text-poetry-muted leading-relaxed italic ${
                  isNepali ? 'font-devanagari' : 'font-display'
                }`}
              >
                &ldquo;{poem.first_line}&rdquo;
              </p>
            )}
          </Link>

          {/* Action Button & Location */}
          <div className="pt-2 flex items-center justify-between gap-3">
            {poem.audio_url ? (
              <button
                type="button"
                onClick={() => setShowPlayer(!showPlayer)}
                className="inline-flex items-center gap-2 rounded-full border border-poetry-accent/40 bg-poetry-bg px-4 py-1.5 text-xs font-sans font-medium uppercase tracking-wider text-poetry-accent hover:border-poetry-accent hover:bg-poetry-accent/10 transition-all shadow-sm cursor-pointer"
              >
                {showPlayer ? <Volume2 className="h-3.5 w-3.5" /> : <Play className="h-3 w-3 fill-current" />}
                <span>{showPlayer ? 'Close Voice' : '▶ Listen'}</span>
              </button>
            ) : (
              <Link
                href={`/poetry/${poem.slug}`}
                prefetch={true}
                className="inline-flex items-center gap-1.5 rounded-full border border-poetry-accent/30 bg-poetry-bg px-4 py-1.5 text-xs font-sans font-medium uppercase tracking-wider text-poetry-accent hover:border-poetry-accent hover:bg-poetry-accent/10 transition-all shadow-sm"
              >
                <span>Read verse</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            )}

            {poem.written_location && (
              <span className="text-[11px] text-poetry-muted italic font-sans flex items-center gap-1">
                <MapPin className="h-3 w-3 text-poetry-accent" />
                {poem.written_location}
              </span>
            )}
          </div>

          {showPlayer && poem.audio_url && (
            <div className="pt-2 animate-fade-in">
              <PoemAudioPlayer audioUrl={poem.audio_url} title={poem.title} />
            </div>
          )}
        </div>

        {/* Desktop View: Wide Asymmetric Alternating Layout */}
        <div className="hidden sm:flex items-start justify-between gap-10 md:gap-16">
          {isOdd ? (
            <>
              {PoemMetaBlock}
              {PoemContentBlock}
            </>
          ) : (
            <>
              {PoemContentBlock}
              {PoemMetaBlock}
            </>
          )}
        </div>
      </article>
    </ScrollReveal>
  )
}



