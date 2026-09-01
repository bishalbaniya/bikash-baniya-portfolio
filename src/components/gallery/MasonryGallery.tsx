'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MemoryPhoto } from '@/components/media/MemoryPhoto'
import { GalleryViewer } from '@/features/gallery/GalleryViewer'
import type { GalleryItem } from '@/features/gallery/GalleryItem'

interface MasonryGalleryProps {
  items: GalleryItem[]
}

export function MasonryGallery({ items }: MasonryGalleryProps) {
  const [activeViewerIndex, setActiveViewerIndex] = useState<number | null>(null)

  return (
    <div className="space-y-8">

      {/* Masonry / Organic Staggered Columns on Darkroom Canvas */}
      <motion.div
        layout
        className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 space-y-6 md:space-y-8"
      >
        <AnimatePresence>
          {items.map((item, index) => {
            const aspects: Array<'portrait' | 'landscape' | 'golden' | 'square'> = [
              'portrait',
              'landscape',
              'golden',
              'portrait',
              'landscape',
              'square',
            ]
            const aspect = (item.aspect as 'portrait' | 'landscape' | 'golden' | 'square') || aspects[index % aspects.length]
            const rotationDegree = index % 4 === 0 ? '-1.5deg' : index % 4 === 1 ? '1.5deg' : index % 4 === 2 ? '-0.8deg' : '0.8deg'

            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: (index % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                style={{ transform: `rotate(${rotationDegree})` }}
                className="break-inside-avoid hover:!rotate-0 transition-transform duration-500 rounded-md bg-white p-2 shadow-photo"
              >
                <MemoryPhoto
                  src={item.src}
                  alt={item.alt || item.title || 'Memory archive fragment'}
                  aspectRatio={aspect}
                  caption={item.title || item.category || undefined}
                  location={item.location || undefined}
                  date={item.capturedAt || undefined}
                  onClick={() => {
                    const originalIndex = items.findIndex((i) => i.id === item.id)
                    setActiveViewerIndex(originalIndex !== -1 ? originalIndex : 0)
                  }}
                />
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {items.length === 0 && (
        <div className="py-20 text-center text-gallery-muted font-sans text-sm">
          No photograph fragments preserved in this archive folder yet.
        </div>
      )}

      {/* Fullscreen Archival Viewer Modal */}
      {activeViewerIndex !== null && (
        <GalleryViewer
          items={items}
          currentIndex={activeViewerIndex}
          onClose={() => setActiveViewerIndex(null)}
          onPrevious={() => setActiveViewerIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : 0))}
          onNext={() => setActiveViewerIndex((prev) => (prev !== null && prev < items.length - 1 ? prev + 1 : prev))}
        />
      )}

    </div>
  )
}
