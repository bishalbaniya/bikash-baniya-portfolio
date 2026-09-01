'use client'

import React from 'react'
import type { GalleryItem } from './GalleryItem'
import { GalleryMetadata } from './GalleryMetadata'
import { SmartImage } from '@/components/media/SmartImage'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

type GalleryViewerProps = {
  items: GalleryItem[]
  currentIndex: number
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
}

export function GalleryViewer({ items, currentIndex, onClose, onPrevious, onNext }: GalleryViewerProps) {
  const item = items[currentIndex]

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 viewer-enter sm:p-8 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 p-2.5 rounded-full bg-white/10 text-stone-200 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
        aria-label="Close viewer"
      >
        <X className="h-5 w-5" />
      </button>

      {currentIndex > 0 && (
        <button
          type="button"
          onClick={onPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 text-stone-200 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}

      {currentIndex < items.length - 1 && (
        <button
          type="button"
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 text-stone-200 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
          aria-label="Next image"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      <div className="flex max-h-[90vh] max-w-5xl flex-col items-center gap-6">
        <div className="relative h-[65vh] w-[min(88vw,1000px)] flex items-center justify-center">
          {item.src ? (
            <SmartImage
              src={item.src}
              alt={item.alt || item.title || item.category}
              fill
              priority
              className="object-contain"
              sizes="90vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-sm border border-stone-700 bg-stone-900">
              <span className="text-sm text-stone-400">
                {item.title || item.category}
              </span>
            </div>
          )}
        </div>
        <div className="text-center text-stone-200 font-sans max-w-lg">
          <GalleryMetadata item={item} />
        </div>
      </div>
    </div>
  )
}
