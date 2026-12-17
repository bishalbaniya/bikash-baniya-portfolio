'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from 'lucide-react'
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
  const touch = useRef<{ x: number; y: number } | null>(null)
  const [expanded, setExpanded] = useState(false)
  const [failed, setFailed] = useState<string>()
  const item = items[currentIndex]
  const first = currentIndex === 0
  const last = currentIndex === items.length - 1

  useEffect(() => {
    const dialog = ref.current
    const trigger = document.activeElement
    dialog?.showModal()
    dialog?.focus()
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = original
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      className="viewer"
      ref={ref}
      aria-label="Memories"
      data-expanded={expanded}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' && !first) onPrevious()
        if (event.key === 'ArrowRight' && !last) onNext()
      }}
    >
      <header>
        <span aria-live="polite" aria-atomic="true">
          {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button
          aria-label={expanded ? 'Show details' : 'Expand photograph'}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <Minimize2 size={19} /> : <Maximize2 size={19} />}
        </button>
        <button aria-label="Close photograph" onClick={onClose}>
          <X />
        </button>
      </header>
      <figure
        onTouchStart={({ touches }) => {
          touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null
        }}
        onTouchEnd={({ changedTouches }) => {
          const start = touch.current
          touch.current = null
          if (!start) return
          const dx = changedTouches[0].clientX - start.x
          const dy = changedTouches[0].clientY - start.y
          if (Math.abs(dx) < Math.max(48, Math.abs(dy) * 1.5)) return
          if (dx < 0 && !last) onNext()
          if (dx > 0 && !first) onPrevious()
        }}
      >
        <div
          className="photo-stage"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          {!item.src || failed === item.src ? (
            <p role="status">Photograph unavailable</p>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={item.id}
              src={item.src}
              alt={item.caption || item.location || 'Photograph'}
              draggable={false}
              onError={() => setFailed(item.src)}
            />
          )}
        </div>
        {(item.caption || item.location) && !expanded && (
          <figcaption key={item.id}>
            {item.caption && <strong>{item.caption}</strong>}
            {item.location && <span>{item.location}</span>}
          </figcaption>
        )}
      </figure>
      {items.length > 1 && (
        <nav aria-label="Photographs">
          <button
            aria-label="Previous photograph"
            onClick={first ? undefined : onPrevious}
            aria-disabled={first}
          >
            <ChevronLeft size={30} />
          </button>
          <button aria-label="Next photograph" onClick={last ? undefined : onNext} aria-disabled={last}>
            <ChevronRight size={30} />
          </button>
        </nav>
      )}
    </dialog>
  )
}
