import Link from 'next/link'
import type { Poem } from './PoetryList'
import { Reveal } from '@/components/motion/Reveal'

type PoetryListItemProps = {
  poem: Poem
  featured?: boolean
  index?: number
}

const typeLabels: Record<string, string> = {
  poem: 'Poem',
  ghazal: 'Ghazal / गजल',
  other: 'Other',
}

const languageLabels: Record<string, string> = {
  ne: 'Nepali',
  en: 'English',
  mixed: 'Mixed',
}

export function PoetryListItem({ poem, featured, index }: PoetryListItemProps) {
  const isEven = index !== undefined && index % 2 === 0

  if (featured) {
    return (
      <Reveal>
        <Link href={`/poetry/${poem.slug}`} className="group block">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 text-xs text-foreground-muted uppercase tracking-wider">
                <span>{typeLabels[poem.poemType] || poem.poemType}</span>
                <span className="text-border">·</span>
                <span>{languageLabels[poem.language] || poem.language}</span>
              </div>
              <h2 className="mt-4 font-display text-3xl leading-display tracking-tight sm:text-4xl lg:text-5xl group-hover:text-accent transition-colors duration-260">
                {poem.title}
              </h2>
              {poem.excerpt && (
                <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
                  {poem.excerpt}
                </p>
              )}
            </div>
            <div className="lg:col-span-4 lg:py-8">
              <div className="flex flex-col gap-2 text-sm text-foreground-muted">
                {poem.writtenLocation && <span>{poem.writtenLocation}</span>}
                {poem.writtenAt && <span>{poem.writtenAt}</span>}
              </div>
            </div>
          </div>
        </Link>
      </Reveal>
    )
  }

  return (
    <Reveal delay={index !== undefined ? index * 60 : 0}>
      <Link href={`/poetry/${poem.slug}`} className="group block">
        <div className={`grid grid-cols-1 gap-6 py-8 border-t border-border first:border-t-0 lg:grid-cols-12 lg:gap-12 ${isEven ? '' : 'lg:[&>*:first-child]:order-2'}`}>
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-xs text-foreground-muted uppercase tracking-wider">
              <span className="font-display text-lg text-accent normal-case tracking-tight">
                {String((index ?? 0) + 1).padStart(2, '0')}
              </span>
              <span className="text-border">·</span>
              <span>{typeLabels[poem.poemType] || poem.poemType}</span>
              <span className="text-border">·</span>
              <span>{languageLabels[poem.language] || poem.language}</span>
            </div>
            <h3 className="mt-3 font-display text-2xl leading-display tracking-tight group-hover:text-accent transition-colors duration-260">
              {poem.title}
            </h3>
            {poem.excerpt && (
              <p className="mt-2 text-sm leading-body text-foreground-muted line-clamp-2">
                {poem.excerpt}
              </p>
            )}
          </div>
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-1 text-xs text-foreground-muted">
              {poem.writtenLocation && <span>{poem.writtenLocation}</span>}
              {poem.writtenAt && <span>{poem.writtenAt}</span>}
            </div>
          </div>
        </div>
      </Link>
    </Reveal>
  )
}
