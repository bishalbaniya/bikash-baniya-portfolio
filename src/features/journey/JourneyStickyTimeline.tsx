'use client'

import React, { useEffect, useRef, useState } from 'react'
import type { JourneyEntry } from '@/lib/types/database'

interface JourneyStickyTimelineProps {
  entries: JourneyEntry[]
}

const chapterShortLabels: Record<string, string> = {
  'manahari': 'Manahari',
  'school-years': 'School',
  'growing-years': 'Growing Up',
  'leaving-home': 'Leaving Home',
  'south-korea': 'South Korea',
  'still-writing': 'Still Writing',
}

export function JourneyStickyTimeline({ entries }: JourneyStickyTimelineProps) {
  const [activeSlug, setActiveSlug] = useState<string>(entries[0]?.slug || '')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleIntersect = (records: IntersectionObserverEntry[]) => {
      // Find the topmost visible entry
      const visible = records
        .filter((r) => r.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

      if (visible.length > 0) {
        setActiveSlug(visible[0].target.id)
      }
    }

    observerRef.current = new IntersectionObserver(handleIntersect, {
      rootMargin: '-15% 0px -60% 0px',
      threshold: 0,
    })

    entries.forEach((entry) => {
      const el = document.getElementById(entry.slug)
      if (el) observerRef.current?.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [entries])

  const scrollTo = (slug: string) => {
    const el = document.getElementById(slug)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <aside
      aria-label="Journey chapter navigation"
      className="hidden lg:block sticky top-28 self-start w-48 shrink-0 pl-4"
    >
      <p className="text-[10px] uppercase tracking-[0.2em] text-journey-muted font-sans font-medium mb-4">
        Life Path
      </p>

      <nav>
        <ol className="relative space-y-0">
          {/* Connecting spine — starts from center of first dot, ends at center of last dot */}
          <li
            aria-hidden="true"
            className="pointer-events-none absolute left-[7px] top-[1.1rem] bottom-[1.1rem] w-[1.5px] bg-gradient-to-b from-accent/40 via-accent/20 to-transparent"
          />

          {/* Deduplicate by chapter — only show the first entry per chapter */}
          {entries.map((entry) => {
            const isActive = entry.slug === activeSlug
            // year is concise & unique per entry (Early years, School, SEE, +2, Leaving Home, Now, Current, Future)
            const label = entry.year || chapterShortLabels[entry.chapter] || entry.chapter || entry.title.split(' ').slice(0, 2).join(' ')

            return (
              <li key={entry.slug} className="relative pl-5">
                {/* Dot — centered on spine (left=7px) using -translate-x-1/2 */}
                <button
                  type="button"
                  onClick={() => scrollTo(entry.slug)}
                  aria-label={`Jump to ${label}`}
                  className="absolute left-[7px] top-[0.7rem] -translate-x-1/2 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-full p-0.5"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-3.5 h-3.5 bg-accent shadow-[0_0_0_4px_rgba(139,115,85,0.2)]'
                        : 'w-2 h-2 bg-journey-muted/40 hover:bg-accent/60'
                    }`}
                  />
                </button>

                {/* Label — no sublabel, yearLabel is already the label */}
                <button
                  type="button"
                  onClick={() => scrollTo(entry.slug)}
                  className={`py-2 text-left text-xs font-sans leading-tight transition-all duration-200 focus-visible:outline-none ${
                    isActive
                      ? 'text-journey-text font-semibold'
                      : 'text-journey-muted hover:text-journey-text'
                  }`}
                >
                  <span className="block">{label}</span>
                </button>
              </li>
            )
          })}

        </ol>
      </nav>
    </aside>
  )
}
