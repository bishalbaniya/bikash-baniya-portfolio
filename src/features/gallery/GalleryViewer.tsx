'use client'
import { useEffect, useRef } from 'react'
import type { GalleryItem } from './GalleryItem'
type Props = {
  items: GalleryItem[]
  currentIndex: number
  onClose: () => void
  onPrevious: () => void
  onNext: () => void
}
export function GalleryViewer({ items, currentIndex, onClose, onPrevious, onNext }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const item = items[currentIndex]
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = original
    }
  }, [])
  return (
    <dialog
      className="viewer"
      ref={ref}
      aria-label="Photograph"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') onPrevious()
        if (e.key === 'ArrowRight') onNext()
      }}
    >
      <button onClick={onClose} className="absolute top-1 right-2">
        Close
      </button>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.src} alt={item.alt || item.title || 'Photograph'} />
        <figcaption aria-live="polite">
          {[item.title, item.location, item.capturedAt].filter(Boolean).join(' · ')}
          <p>{item.caption}</p>
          <em>{item.quoteOrThought}</em>
        </figcaption>
      </figure>
      <nav className="flex items-center justify-between">
        <button onClick={onPrevious} disabled={!currentIndex}>
          Previous
        </button>
        <span>
          {currentIndex + 1} / {items.length}
        </span>
        <button disabled={currentIndex === items.length - 1} onClick={onNext}>
          Next
        </button>
      </nav>
    </dialog>
  )
}
