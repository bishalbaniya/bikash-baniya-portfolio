import React from 'react'
import Link from 'next/link'
import { ArrowRight, Volume2 } from 'lucide-react'
import { LanguageBadge } from './LanguageBadge'
import { CoverImage } from '@/components/media/CoverImage'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import type { Poem } from '@/lib/types/database'

interface PoemCardProps {
  poem: Poem
  index?: number
}

export function PoemCard({ poem, index = 0 }: PoemCardProps) {
  const isNepali = poem.language === 'ne'
  const hasCover = Boolean(poem.cover_image)

  return (
    <ScrollReveal
      delay={index * 50}
      className="py-6 sm:py-8 border-b border-poetry-border/60 last:border-b-0"
    >
      <article className="group relative">
        <Link
          href={`/poetry/${poem.slug}`}
          prefetch={true}
          className="block"
        >
          {/* Asymmetric Desktop Layout: Left Title & Stanzas, Right Context & Number */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8">
            
            {/* Left Main Editorial Body */}
            <div className="flex-1 space-y-2.5">
              <div className="flex items-center gap-3">
                <LanguageBadge language={poem.language} />
                {poem.poem_type && (
                  <span className="text-[11px] uppercase tracking-wider text-poetry-muted font-sans">
                    {poem.poem_type}
                  </span>
                )}
                {poem.audio_url && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-poetry-accent uppercase tracking-wider font-sans font-medium">
                    <Volume2 className="h-3 w-3" />
                    Voice
                  </span>
                )}
              </div>

              <h2
                className={`text-2xl sm:text-3xl text-poetry-text font-normal tracking-tight group-hover:text-poetry-accent transition-colors ${
                  isNepali ? 'font-devanagari font-medium' : 'font-display'
                }`}
              >
                {poem.title}
              </h2>

              {poem.first_line && (
                <p
                  className={`text-base sm:text-lg text-poetry-muted leading-relaxed italic ${
                    isNepali ? 'font-devanagari' : 'font-display'
                  }`}
                >
                  &ldquo;{poem.first_line}&rdquo;
                </p>
              )}

              <div className="pt-1 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-poetry-accent font-sans group-hover:text-poetry-text transition-colors">
                <span>Read verse</span>
                <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Right Meta Column & Optional Cover */}
            <div className="flex md:flex-col md:items-end justify-between md:justify-start gap-3 shrink-0 text-xs text-poetry-muted font-sans">
              <span className="font-display text-sm tracking-widest text-poetry-accent font-medium">
                {String(index + 1).padStart(2, '0')}
              </span>
              
              {poem.written_location && (
                <span className="italic">{poem.written_location}</span>
              )}

              {hasCover && poem.cover_image && (
                <div className="hidden md:block w-24 pt-2">
                  <CoverImage
                    src={poem.cover_image}
                    alt={poem.title}
                    aspectRatio="book"
                  />
                </div>
              )}
            </div>

          </div>

        </Link>
      </article>
    </ScrollReveal>
  )
}
