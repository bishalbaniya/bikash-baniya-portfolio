'use client'

import React from 'react'
import { Globe } from 'lucide-react'

export interface LanguageSwitchProps {
  currentLanguage: string
  availableLanguages?: Array<{ code: string; label: string }>
  onLanguageChange: (lang: string) => void
  className?: string
}

const defaultLanguages = [
  { code: 'en', label: 'English' },
  { code: 'ne', label: 'नेपाली' },
]

export function LanguageSwitch({
  currentLanguage,
  availableLanguages = defaultLanguages,
  onLanguageChange,
  className = '',
}: LanguageSwitchProps) {
  return (
    <div className={`flex items-center gap-2 font-sans ${className}`}>
      <span className="text-[11px] font-medium uppercase tracking-wider text-poetry-muted flex items-center gap-1 shrink-0">
        <Globe className="h-3 w-3 text-poetry-accent" />
        <span>Language</span>
      </span>

      <div className="inline-flex rounded-full border border-poetry-border/70 bg-poetry-bg p-0.5 text-xs shadow-soft">
        {availableLanguages.map((lang) => {
          const isActive = currentLanguage === lang.code
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => onLanguageChange(lang.code)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                isActive
                  ? 'bg-poetry-accent text-white shadow-sm'
                  : 'text-poetry-muted hover:text-poetry-text'
              }`}
            >
              {lang.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
