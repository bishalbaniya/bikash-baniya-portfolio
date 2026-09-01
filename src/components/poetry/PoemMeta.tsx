'use client'

import React from 'react'
import { MapPin, Calendar, Feather } from 'lucide-react'
import { LanguageBadge } from './LanguageBadge'

interface PoemMetaProps {
  language?: string | null
  poemType?: string | null
  writtenAt?: string | null
  writtenLocation?: string | null
  className?: string
}

const typeLabels: Record<string, string> = {
  poem: 'कविता · Poem',
  ghazal: 'गजल · Ghazal',
  other: 'Verse',
}

export function PoemMeta({
  language,
  poemType = 'poem',
  writtenAt,
  writtenLocation,
  className = '',
}: PoemMetaProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 text-xs text-foreground-muted font-sans ${className}`}>
      <LanguageBadge language={language} />

      {poemType && (
        <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-accent font-medium">
          <Feather className="h-3 w-3" />
          {typeLabels[poemType] || poemType}
        </span>
      )}

      {writtenLocation && (
        <span className="inline-flex items-center gap-1 text-foreground-faint text-[11px]">
          <MapPin className="h-3 w-3" />
          {writtenLocation}
        </span>
      )}

      {writtenAt && (
        <span className="inline-flex items-center gap-1 text-foreground-faint text-[11px]">
          <Calendar className="h-3 w-3" />
          {writtenAt}
        </span>
      )}
    </div>
  )
}
