import React from 'react'
import Link from 'next/link'
import { Play, MapPin } from 'lucide-react'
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
  const isRightLeaning = index % 2 === 1

  return (
    <ScrollReveal
      delay={index * 40}
      className={`py-8 sm:py-10 transition-all rounded-2xl p-6 sm:p-8 hover:bg-poetry-elevated/90 ${
        isRightLeaning ? 'md:ml-auto md:max-w-3xl' : 'md:mr-auto md:max-w-3xl'
      }`}
    >
      <article className="group relative">
        <Link
          href={`/poetry/${poem.slug}`}
          prefetch={true}
          className="block space-y-4"
        >
          {/* Top Meta Line: Language, Type, Number */}
          <div className="flex items-center justify-between gap-3 text-xs text-poetry-muted font-sans">
            <div className="flex items-center gap-3">
              <LanguageBadge language={poem.language} />
              {poem.poem_type && (
                <span className="text-[11px] uppercase tracking-wider text-poetry-muted font-medium">
                  {poem.poem_type === 'ghazal' ? 'Ghazal · गजल' : 'Poem · कविता'}
                </span>
              )}
            </div>

            <span className="font-display text-sm tracking-widest text-poetry-accent font-semibold">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            
            {/* Title & Excerpt */}
            <div className="flex-1 space-y-3">
              <h2
                className={`text-2xl sm:text-3xl lg:text-[2.2rem] text-poetry-text font-normal tracking-tight group-hover:text-poetry-accent transition-colors ${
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

              {/* Minimal Aesthetic Manuscript Button */}
              <div className="pt-3 flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-poetry-accent/30 bg-poetry-bg px-4 py-1.5 text-xs font-sans font-medium uppercase tracking-wider text-poetry-accent group-hover:border-poetry-accent group-hover:bg-poetry-accent/10 transition-all">
                  <Play className="h-3 w-3 fill-current" />
                  <span>{poem.audio_url ? 'Listen' : 'Read'}</span>
                </span>

                {poem.written_location && (
                  <span className="inline-flex items-center gap-1 text-poetry-muted text-xs italic font-sans">
                    <MapPin className="h-3 w-3 text-poetry-accent" />
                    {poem.written_location}
                  </span>
                )}
              </div>
            </div>

            {/* Optional Cover Artwork */}
            {hasCover && poem.cover_image && (
              <div className="hidden sm:block w-24 shrink-0 pt-1">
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

        </Link>
      </article>
    </ScrollReveal>
  )
}


