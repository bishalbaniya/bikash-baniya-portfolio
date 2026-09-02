import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { ArrowRight, Feather, MapPin } from 'lucide-react'
import { LanguageBadge } from '@/components/poetry/LanguageBadge'

interface JourneyPoetryInterludeProps {
  poem?: {
    title: string
    slug: string
    language?: string | null
    body?: any
    full_poem?: string | null
    excerpt?: string | null
    first_line?: string | null
    writtenLocation?: string | null
    written_location?: string | null
    writtenAt?: string | null
    written_at?: string | null
  } | null
}

export function JourneyPoetryInterlude({ poem }: JourneyPoetryInterludeProps) {
  if (!poem) return null

  const isNepali = poem.language === 'ne'
  let rawBody = typeof poem.body === 'string' ? poem.body : poem.full_poem || ''
  if (!rawBody && typeof poem.body === 'object' && poem.body?.root?.children) {
    try {
      rawBody = poem.body.root.children
        .map((c: any) => c.children?.map((n: any) => n.text || '').join('') || '')
        .join('\n')
    } catch {
      rawBody = ''
    }
  }

  const lines = rawBody
    ? rawBody.split('\n').filter((l: string) => l.trim().length > 0).slice(0, 4)
    : poem.excerpt || poem.first_line
      ? [poem.excerpt || poem.first_line || '']
      : ['I carried yesterday', 'into every tomorrow.']

  const location = poem.writtenLocation || poem.written_location
  const date = poem.writtenAt || poem.written_at

  return (
    <Section spacing="compact" className="bg-background-dark text-dark-foreground my-8 sm:my-14" dataCursorTheme="dark">
      <Container width="reading">
        <div className="flex flex-col items-center text-center space-y-6">
          {/* Section Eyebrow */}
          <div className="flex items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-medium tracking-[0.25em] uppercase text-amber-400/90">
              <Feather className="h-3.5 w-3.5" />
              <span>Words Along the Way</span>
            </span>
            {poem.language && <LanguageBadge language={poem.language} />}
          </div>

          {/* Poem Verse Card */}
          <div className="space-y-4 max-w-xl">
            <h3
              className={`text-2xl sm:text-3xl text-dark-foreground font-normal tracking-tight ${
                isNepali ? 'font-devanagari font-medium' : 'font-display'
              }`}
            >
              {poem.title}
            </h3>

            <blockquote
              className={`space-y-2.5 text-dark-foreground/90 italic font-display text-lg sm:text-xl leading-relaxed ${
                isNepali ? 'font-devanagari not-italic' : ''
              }`}
            >
              {lines.map((line, idx) => (
                <p key={idx}>&ldquo;{line}&rdquo;</p>
              ))}
            </blockquote>

            {(location || date) && (
              <p className="pt-2 text-xs text-dark-muted font-sans flex items-center justify-center gap-1.5">
                {location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-amber-400" />
                    <span>{location}</span>
                  </span>
                )}
                {location && date && <span>·</span>}
                {date && <span>{date}</span>}
              </p>
            )}
          </div>

          {/* Read full poem Link */}
          <div className="pt-1">
            <Link
              href={poem.slug ? `/poetry/${poem.slug}` : '/poetry'}
              prefetch={true}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-amber-400 hover:text-white font-medium transition-colors font-sans border-b border-amber-400/30 pb-0.5 hover:border-amber-400"
            >
              <span>Read full poem</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  )
}


