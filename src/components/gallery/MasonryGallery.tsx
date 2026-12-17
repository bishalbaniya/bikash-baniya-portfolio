'use client'

import React, { useState } from 'react'
import { SmartImage } from '@/components/media/SmartImage'
import { GalleryViewer } from '@/features/gallery/GalleryViewer'
import type { GalleryItem } from '@/features/gallery/GalleryItem'

interface MasonryGalleryProps {
  items: GalleryItem[]
}

export function MasonryGallery({ items }: MasonryGalleryProps) {
  const [activeViewerIndex, setActiveViewerIndex] = useState<number | null>(null)

  return (
    <div className="space-y-8">
      <div className="photographs">
        {items.map((item, i) => (
          <button
            key={item.id}
            className="text-left"
            onClick={() => setActiveViewerIndex(i)}
          >
            <SmartImage
              src={item.src}
              alt={item.alt || item.title || 'View photograph'}
              width={680}
              height={840}
              className="w-full h-auto"
              sizes="(max-width: 703px) 90vw, (max-width: 1023px) 45vw, 400px"
            />
            <span className="details block">{[item.title, item.location].filter(Boolean).join(' · ')}</span>
          </button>
        ))}
      </div>
      {/* Fullscreen Archival Viewer Modal */}
      {activeViewerIndex !== null && (
        <GalleryViewer
          items={items}
          currentIndex={activeViewerIndex}
          onClose={() => setActiveViewerIndex(null)}
          onPrevious={() => setActiveViewerIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : 0))}
          onNext={() =>
            setActiveViewerIndex((prev) => (prev !== null && prev < items.length - 1 ? prev + 1 : prev))
          }
        />
      )}
    </div>
  )
}
