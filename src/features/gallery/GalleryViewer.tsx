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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-[3px] p-4 sm:p-8 animate-fade-in select-none"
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
        className="fixed right-5 top-5 sm:right-7 sm:top-7 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/85 text-foreground hover:bg-white hover:border-black/25 shadow-medium backdrop-blur-md transition-all cursor-pointer"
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
          className="fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/85 text-foreground hover:bg-white hover:border-black/25 shadow-medium backdrop-blur-md transition-all cursor-pointer"
          aria-label="Previous photograph"
        >
          <ChevronLeft className="h-6 w-6" />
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
          className="fixed right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/85 text-foreground hover:bg-white hover:border-black/25 shadow-medium backdrop-blur-md transition-all cursor-pointer"
          aria-label="Next photograph"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      {/* Snug Vintage Printed Photograph Frame */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative memory-frame bg-[#FCFBF8] p-3.5 sm:p-4 rounded-[3.5px] border-[1.8px] border-[#C9C3B9] shadow-2xl max-h-[92vh] max-w-[92vw] flex flex-col items-center w-fit mx-auto overflow-hidden animate-fade-in"
      >
        {item.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.src}
            alt={item.alt || item.title || 'Archival photograph'}
            className="max-h-[72vh] sm:max-h-[78vh] max-w-[85vw] w-auto h-auto object-contain rounded-[1px] select-none block shadow-inner"
          />
        ) : (
          <div className="flex h-64 w-64 items-center justify-center rounded bg-neutral-100 text-neutral-500">
            No image
          </div>
        )}

        {/* Vintage Printed Photo Note Below Image */}
        {(item.title || item.location || item.capturedAt || item.caption) && (
          <div className="w-full text-center space-y-1 pt-2.5 font-sans select-text">
            {item.title && (
              <h3 className="font-display text-base sm:text-lg text-foreground font-normal">
                {item.title}
              </h3>
            )}
            <div className="flex items-center justify-center gap-2 text-xs text-foreground-muted">
              {item.location && <span>{item.location}</span>}
              {item.location && item.capturedAt && <span>·</span>}
              {item.capturedAt && <span>{item.capturedAt}</span>}
            </div>
            {item.caption && (
              <p className="text-xs text-foreground-muted italic max-w-sm mx-auto pt-0.5">
                &ldquo;{item.caption}&rdquo;
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
