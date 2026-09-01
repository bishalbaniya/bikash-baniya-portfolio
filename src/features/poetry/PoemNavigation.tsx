import Link from 'next/link'
import type { Poem } from './PoetryList'

type PoemNavigationProps = {
  previous?: Poem
  next?: Poem
}

export function PoemNavigation({ previous, next }: PoemNavigationProps) {
  return (
    <div className="mt-16 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
      {previous ? (
        <Link href={`/poetry/${previous.slug}`} className="group block max-w-xs">
          <p className="text-xs text-foreground-muted uppercase tracking-wider">← Previous</p>
          <p className="mt-2 font-display text-lg leading-display group-hover:text-accent transition-colors duration-260">
            {previous.title}
          </p>
        </Link>
      ) : (
        <span aria-hidden="true" className="max-w-xs" />
      )}
      {next ? (
        <Link href={`/poetry/${next.slug}`} className="group block max-w-xs text-left sm:text-right">
          <p className="text-xs text-foreground-muted uppercase tracking-wider">Next →</p>
          <p className="mt-2 font-display text-lg leading-display group-hover:text-accent transition-colors duration-260">
            {next.title}
          </p>
        </Link>
      ) : (
        <span aria-hidden="true" className="max-w-xs" />
      )}
    </div>
  )
}
