import React from 'react'
import Link from 'next/link'
import { ArrowRight, Volume2 } from 'lucide-react'
import { PoemMeta } from './PoemMeta'
import { CoverImage } from '@/components/media/CoverImage'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import type { Poem } from '@/lib/types/database'

interface PoemCardProps {
  poem: Poem
  index?: number
}

export function PoemCard({ poem, index = 0 }: PoemCardProps) {
  const isNepali = poem.language === 'ne'
  const isOffset = index % 2 === 1
  const hasCover = Boolean(poem.cover_image)

  return (
    <ScrollReveal
      delay={index * 60}
      className={`py-8 md:py-12 border-b border-border/50 last:border-b-0 ${
        isOffset ? 'md:pl-10' : 'md:pr-10'
      }`}
    >
      <article className="group relative">
        <Link href={`/poetry/${poem.slug}`} className="block space-y-4">
          
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
            <PoemMeta
              language={poem.language}
              poemType={poem.poem_type}
              writtenLocation={poem.written_location}
              writtenAt={poem.written_at}
            />

            <div className="flex items-center gap-3">
              {poem.audio_url && (
                <span className="inline-flex items-center gap-1 text-[10px] text-accent uppercase tracking-wider font-sans font-medium">
                  <Volume2 className="h-3 w-3" />
                  Voice
                </span>
              )}
              <span className="font-display text-xs tracking-widest text-accent sm:text-right font-medium">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            <div className={`space-y-2.5 ${hasCover ? 'md:col-span-8' : 'md:col-span-12'}`}>
              <h2
                className={`text-2xl sm:text-3xl text-foreground font-normal tracking-tight group-hover:text-accent transition-colors ${
                  isNepali ? 'font-devanagari font-medium' : 'font-display'
                }`}
              >
                {poem.title}
              </h2>

              {poem.first_line && (
                <p
                  className={`text-base sm:text-lg text-foreground-muted leading-relaxed italic ${
                    isNepali ? 'font-devanagari' : 'font-display'
                  }`}
                >
                  &ldquo;{poem.first_line}&rdquo;
                </p>
              )}

              <div className="pt-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-accent font-sans group-hover:text-foreground transition-colors">
                <span>Read verse</span>
                <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {hasCover && poem.cover_image && (
              <div className="md:col-span-4 max-w-[200px] shrink-0">
                <CoverImage
                  src={poem.cover_image}
                  alt={poem.title}
                  aspectRatio="book"
                />
              </div>
            )}

          </div>

        </Link>
      </article>
    </ScrollReveal>
  )
}
