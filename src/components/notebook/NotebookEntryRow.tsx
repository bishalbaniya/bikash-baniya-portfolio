'use client'

import React, { useState } from 'react'
import Link from 'next/link'

interface NotebookEntryRowProps {
  id: string
  slug: string
  title?: string | null
  content: string
  entryDate?: string | null
  location?: string | null
  index?: number
}

function formatDate(dateString: string | undefined | null): string {
  if (!dateString) return ''
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
  } catch {
    return dateString
  }
}

export function NotebookEntryRow({
  slug,
  title,
  content,
  entryDate,
  location,
}: NotebookEntryRowProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <article
      className={`transition-transform duration-300 ease-out ${hovered ? '-translate-y-0.5' : 'translate-y-0'}`}
    >
      <Link
        href={`/notebook/${slug}`}
        className="group flex flex-col gap-2 outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded-sm"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={title ? `Read notebook entry: ${title}` : 'Read notebook entry'}
      >
        <div className="flex items-baseline justify-between gap-4">
          {title ? (
            <div className="relative">
              <h2
                className={`font-display text-heading font-medium transition-colors duration-200 ${hovered ? 'text-accent' : 'text-foreground'}`}
              >
                {title}
              </h2>
              {/* Animated underline — grows from left on hover */}
              <span
                aria-hidden="true"
                className={`absolute bottom-[-2px] left-0 h-[1px] bg-accent origin-left transition-transform duration-300 ease-out ${hovered ? 'scale-x-100' : 'scale-x-0'}`}
                style={{ width: '100%' }}
              />
            </div>
          ) : null}
          <time
            dateTime={entryDate || undefined}
            className="shrink-0 text-caption text-foreground-muted"
          >
            {formatDate(entryDate)}
          </time>
        </div>

        {location && (
          <p className="text-caption text-foreground-muted">{location}</p>
        )}

        <p
          className={`text-body-copy leading-relaxed line-clamp-3 transition-colors duration-200 ${hovered ? 'text-foreground-muted/90' : 'text-foreground-muted'}`}
        >
          {content}
        </p>
      </Link>
    </article>
  )
}
