'use client'

import { useEffect, useState } from 'react'
import { GalleryViewer } from './GalleryViewer'
import type { GalleryItem } from './GalleryItem'

type GalleryViewerClientProps = {
  items: GalleryItem[]
}

export function GalleryViewerClient({ items }: GalleryViewerClientProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const customEvent = event as CustomEvent<{ index: number }>
      setCurrentIndex(customEvent.detail.index)
      setIsOpen(true)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) return

      if (event.key === 'Escape') {
        setIsOpen(false)
      } else if (event.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.max(0, prev - 1))
      } else if (event.key === 'ArrowRight') {
        setCurrentIndex((prev) => Math.min(items.length - 1, prev + 1))
      }
    }

    window.addEventListener('open-gallery-viewer', handleOpen)
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('open-gallery-viewer', handleOpen)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, items.length])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  const handleClose = () => setIsOpen(false)
  const handlePrevious = () => setCurrentIndex((prev) => Math.max(0, prev - 1))
  const handleNext = () => setCurrentIndex((prev) => Math.min(items.length - 1, prev + 1))

  if (!isOpen) return null

  return (
    <GalleryViewer
      items={items}
      currentIndex={currentIndex}
      onClose={handleClose}
      onPrevious={handlePrevious}
      onNext={handleNext}
    />
  )
}
