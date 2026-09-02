'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { GalleryItem } from './GalleryItem'
import { SmartImage } from '@/components/media/SmartImage'
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from 'lucide-react'

type GalleryViewerProps = {
  items: GalleryItem[]
  currentIndex: number
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
}

export function GalleryViewer({ items, currentIndex, onClose, onPrevious, onNext }: GalleryViewerProps) {
  const item = items[currentIndex]
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Handle browser back button properly
  useEffect(() => {
    window.history.pushState({ modal: 'gallery-viewer' }, '', window.location.href)

    const handlePopState = () => {
      onClose()
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && currentIndex > 0) onPrevious()
      if (e.key === 'ArrowRight' && currentIndex < items.length - 1) onNext()
    }

    window.addEventListener('popstate', handlePopState)
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [currentIndex, items.length, onClose, onNext, onPrevious])

  // Lock body scroll
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  if (!item || !mounted) return null

  const modalContent = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-xl p-4 sm:p-8 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Archive memory viewer"
      onClick={onClose}
    >
      {/* Top-Right Floating Glass Close Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        className="fixed right-6 top-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground hover:text-accent hover:border-accent shadow-medium backdrop-blur-md transition-all cursor-pointer"
        aria-label="Close viewer"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Previous Photo Button */}
      {currentIndex > 0 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onPrevious()
          }}
          className="fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground hover:text-accent hover:border-accent shadow-medium backdrop-blur-md transition-all cursor-pointer"
          aria-label="Previous photograph"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {/* Next Photo Button */}
      {currentIndex < items.length - 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onNext()
          }}
          className="fixed right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground hover:text-accent hover:border-accent shadow-medium backdrop-blur-md transition-all cursor-pointer"
          aria-label="Next photograph"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      {/* Centered Archival Photograph Card */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[95vh] max-w-4xl w-full flex flex-col items-center gap-4 memory-frame bg-[#FCFBF8] p-4 sm:p-6 rounded-md shadow-2xl border border-[#C9C3B9] overflow-y-auto"
      >
        <div className="relative h-[55vh] sm:h-[65vh] w-full flex items-center justify-center overflow-hidden rounded-[2px] bg-transparent">
          {item.src ? (
            <SmartImage
              src={item.src}
              alt={item.alt || item.title || 'Archival photograph'}
              fill
              priority
              className="object-contain"
              sizes="(max-width: 1024px) 90vw, 800px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded border border-border bg-background-elevated">
              <span className="text-sm text-foreground-muted">{item.title || 'Memory'}</span>
            </div>
          )}
        </div>

        {/* Archival Metadata Section */}
        <div className="w-full text-center space-y-1.5 pt-2 border-t border-border/40 font-sans shrink-0">
          {item.title && (
            <h3 className="font-display text-xl sm:text-2xl text-foreground font-normal">
              {item.title}
            </h3>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-foreground-muted">
            {item.location && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3 text-accent" />
                <span>{item.location}</span>
              </span>
            )}
            {item.capturedAt && (
              <span className="flex items-center gap-1 text-foreground-faint">
                <Calendar className="h-3 w-3 text-accent" />
                <span>{item.capturedAt}</span>
              </span>
            )}
          </div>

          {item.caption && (
            <p className="text-xs sm:text-sm text-foreground-muted italic max-w-md mx-auto pt-1">
              &ldquo;{item.caption}&rdquo;
            </p>
          )}
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
