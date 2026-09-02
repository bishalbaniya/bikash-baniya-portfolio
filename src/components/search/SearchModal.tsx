'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X, Feather, Image, Compass, BookOpen } from 'lucide-react'

type SearchResult = {
  id: string
  title: string
  excerpt?: string
  url: string
  type: 'poem' | 'memory' | 'journey' | 'notebook'
  meta?: string
}

type SearchResults = {
  poems: SearchResult[]
  memories: SearchResult[]
  journey: SearchResult[]
  notebook: SearchResult[]
}

const typeConfig = {
  poem: { label: 'Poetry', icon: Feather, color: 'text-poetry-accent' },
  memory: { label: 'Memories', icon: Image, color: 'text-accent' },
  journey: { label: 'Journey', icon: Compass, color: 'text-journey-accent' },
  notebook: { label: 'Notebook', icon: BookOpen, color: 'text-foreground-muted' },
}

interface SearchModalProps {
  onClose: () => void
}

export function SearchModal({ onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResults | null>(null)
  const [loading, setLoading] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Debounced search
  const search = useCallback((q: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (q.length < 2) {
      setResults(null)
      setLoading(false)
      return
    }

    setLoading(true)
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`)
        const data = await res.json()
        setResults(data)
        setSelectedIndex(-1)
      } catch {
        setResults(null)
      } finally {
        setLoading(false)
      }
    }, 300)
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value
    setQuery(v)
    search(v)
  }

  // Flatten results for keyboard navigation
  const allResults: SearchResult[] = results
    ? [
        ...results.poems,
        ...results.memories,
        ...results.journey,
        ...results.notebook,
      ]
    : []

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((i) => Math.min(i + 1, allResults.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((i) => Math.max(i - 1, -1))
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault()
      const target = allResults[selectedIndex]
      if (target) {
        router.push(target.url)
        onClose()
      }
    }
  }

  const handleResultClick = (url: string) => {
    router.push(url)
    onClose()
  }

  const hasResults =
    results &&
    (results.poems.length > 0 ||
      results.memories.length > 0 ||
      results.journey.length > 0 ||
      results.notebook.length > 0)

  let flatIndex = 0

  const renderGroup = (items: SearchResult[], type: SearchResult['type']) => {
    if (items.length === 0) return null
    const config = typeConfig[type]
    const Icon = config.icon

    return (
      <div key={type} className="space-y-0.5">
        <div className="flex items-center gap-1.5 px-4 py-1.5 text-[10px] uppercase tracking-widest text-foreground-faint font-sans font-medium">
          <Icon className={`h-3 w-3 ${config.color}`} aria-hidden="true" />
          <span>{config.label}</span>
        </div>
        {items.map((item) => {
          const currentFlat = flatIndex++
          const isSelected = currentFlat === selectedIndex

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleResultClick(item.url)}
              onMouseEnter={() => setSelectedIndex(currentFlat)}
              role="option"
              aria-selected={isSelected}
              className={`w-full text-left px-4 py-2.5 transition-colors duration-100 ${
                isSelected
                  ? 'bg-accent/8 text-foreground'
                  : 'text-foreground-muted hover:bg-background-elevated/60 hover:text-foreground'
              }`}
            >
              <p className="text-sm font-medium font-sans leading-snug">{item.title}</p>
              {item.excerpt && (
                <p className="text-xs text-foreground-faint mt-0.5 font-sans line-clamp-1">
                  {item.excerpt}
                </p>
              )}
              {item.meta && (
                <p className="text-[10px] text-foreground-faint/70 mt-0.5 font-sans italic">
                  {item.meta}
                </p>
              )}
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[200] bg-background/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="fixed left-1/2 top-[12vh] z-[201] w-full max-w-xl -translate-x-1/2 rounded-2xl border border-border/80 bg-background shadow-[0_24px_80px_rgba(0,0,0,0.18)] overflow-hidden"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border/60">
          <Search className="h-4 w-4 text-foreground-muted shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Search poems, memories, journey, notebook…"
            aria-label="Search across the journal"
            aria-autocomplete="list"
            aria-controls="search-results"
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-foreground-faint outline-none font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(''); setResults(null); inputRef.current?.focus() }}
              aria-label="Clear search"
              className="shrink-0 text-foreground-faint hover:text-foreground transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Results */}
        <div
          id="search-results"
          role="listbox"
          aria-label="Search results"
          className="max-h-[60vh] overflow-y-auto py-2"
        >
          {loading && (
            <p className="px-4 py-6 text-sm text-foreground-faint text-center font-sans italic">
              Searching…
            </p>
          )}

          {!loading && query.length >= 2 && !hasResults && (
            <p className="px-4 py-6 text-sm text-foreground-faint text-center font-sans italic">
              Nothing found for &ldquo;{query}&rdquo;
            </p>
          )}

          {!loading && query.length < 2 && (
            <p className="px-4 py-6 text-sm text-foreground-faint text-center font-sans italic">
              Type to search across the journal.
            </p>
          )}

          {!loading && results && (
            <div className="divide-y divide-border/30">
              {renderGroup(results.poems, 'poem')}
              {renderGroup(results.memories, 'memory')}
              {renderGroup(results.journey, 'journey')}
              {renderGroup(results.notebook, 'notebook')}
            </div>
          )}
        </div>

        {/* Footer hint */}
        <div className="border-t border-border/40 px-4 py-2 flex items-center gap-3 text-[10px] text-foreground-faint font-sans">
          <span><kbd className="rounded border border-border px-1 py-0.5 text-[9px]">↑↓</kbd> navigate</span>
          <span><kbd className="rounded border border-border px-1 py-0.5 text-[9px]">Enter</kbd> open</span>
          <span><kbd className="rounded border border-border px-1 py-0.5 text-[9px]">Esc</kbd> close</span>
        </div>
      </div>
    </>
  )
}
