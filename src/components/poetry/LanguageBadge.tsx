'use client'

import React from 'react'

interface LanguageBadgeProps {
  language?: string | null
  className?: string
}

export function LanguageBadge({ language = 'ne', className = '' }: LanguageBadgeProps) {
  const isNepali = language === 'ne'
  const isMixed = language === 'mixed'

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-wider uppercase font-sans border ${
        isNepali
          ? 'border-accent/30 bg-accent/10 text-accent'
          : isMixed
            ? 'border-emerald-800/30 bg-emerald-800/10 text-emerald-800'
            : 'border-stone-400/30 bg-stone-100 text-foreground-muted'
      } ${className}`}
    >
      {isNepali ? 'नेपाली · Nepali' : isMixed ? 'द्विभाषिक · Mixed' : 'English'}
    </span>
  )
}
