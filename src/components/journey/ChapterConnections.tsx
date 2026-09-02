import React from 'react'
import Link from 'next/link'
import { Feather, Camera, BookOpen } from 'lucide-react'
import type { JourneyRelatedContent } from '@/lib/queries/journey'

interface ChapterConnectionsProps {
  relations: JourneyRelatedContent
}

export function ChapterConnections({ relations }: ChapterConnectionsProps) {
  const hasPoems = relations.poems.length > 0
  const hasMemories = relations.memories.length > 0
  const hasNotebook = relations.notebook.length > 0

  if (!hasPoems && !hasMemories && !hasNotebook) return null

  return (
    <div className="mt-8 pt-6 border-t border-accent/15">
      <p className="text-[10px] uppercase tracking-[0.2em] text-journey-muted font-sans font-medium mb-4">
        From this chapter
      </p>
      <div className="space-y-3">
        {hasPoems && (
          <div className="flex items-start gap-3">
            <Feather className="h-3.5 w-3.5 text-accent mt-0.5 shrink-0" />
            <div className="space-y-1">
              {relations.poems.map((poem) => (
                <Link
                  key={poem.id}
                  href={`/poetry/${poem.slug}`}
                  className="block text-sm font-display italic text-journey-muted hover:text-journey-text transition-colors"
                >
                  {poem.title}
                </Link>
              ))}
            </div>
          </div>
        )}

        {hasMemories && (
          <div className="flex items-start gap-3">
            <Camera className="h-3.5 w-3.5 text-accent mt-0.5 shrink-0" />
            <div className="space-y-1">
              {relations.memories.map((memory) => (
                <Link
                  key={memory.id}
                  href="/memories"
                  className="block text-sm font-sans text-journey-muted hover:text-journey-text transition-colors"
                >
                  {memory.title || memory.location || 'A memory'}
                </Link>
              ))}
            </div>
          </div>
        )}

        {hasNotebook && (
          <div className="flex items-start gap-3">
            <BookOpen className="h-3.5 w-3.5 text-accent mt-0.5 shrink-0" />
            <div className="space-y-1">
              {relations.notebook.map((entry) => (
                <Link
                  key={entry.id}
                  href={`/notebook/${entry.slug}`}
                  className="block text-sm font-sans text-journey-muted hover:text-journey-text transition-colors"
                >
                  {entry.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
