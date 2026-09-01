'use client'

import type { GalleryItem } from './GalleryItem'
import { GalleryMetadata } from './GalleryMetadata'
import Image from 'next/image'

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-background-dark p-4 viewer-enter sm:p-8"
      data-cursor-theme="dark"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-2 top-2 p-2 text-dark-muted hover:text-dark-foreground transition-colors duration-260 sm:right-4 sm:top-4"
        aria-label="Close viewer"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {currentIndex > 0 && (
        <button
          type="button"
          onClick={onPrevious}
          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-dark-muted hover:text-dark-foreground transition-colors duration-260 sm:left-4 sm:top-1/2"
          aria-label="Previous image"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
      )}

      {currentIndex < items.length - 1 && (
        <button
          type="button"
          onClick={onNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-dark-muted hover:text-dark-foreground transition-colors duration-260 sm:right-4 sm:top-1/2"
          aria-label="Next image"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      )}

      <div className="flex max-h-[90vh] max-w-6xl flex-col items-center gap-6">
        <div className="relative h-[65vh] w-[min(88vw,1100px)]">
          {item.src ? (
            <Image
              src={item.src}
              alt={item.alt || item.title || item.category}
              fill
              width={1200}
              height={800}
              priority
              className="object-contain"
              sizes="90vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-sm border border-dark-border">
              <span className="text-sm text-dark-muted">
                {item.title || item.category}
              </span>
            </div>
          )}
        </div>
        <div className="text-center text-dark-foreground">
          <GalleryMetadata item={item} />
        </div>
      </div>
    </div>
  )
}
