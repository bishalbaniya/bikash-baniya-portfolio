'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MemoryPhoto } from '@/components/media/MemoryPhoto'
import { GalleryViewer } from '@/features/gallery/GalleryViewer'
import type { GalleryItem } from '@/features/gallery/GalleryItem'

interface MasonryGalleryProps {
  items: GalleryItem[]
}

const categories = [
  { id: 'all', label: 'All Fragments' },
  { id: 'manahari', label: 'Manahari' },
  { id: 'school', label: 'School Days' },
  { id: 'places', label: 'Places & Roads' },
  { id: 'korea', label: 'South Korea' },
  { id: 'friends', label: 'Friends' },
]

export function MasonryGallery({ items }: MasonryGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeViewerIndex, setActiveViewerIndex] = useState<number | null>(null)

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter((item) => {
        const cat = item.category?.toLowerCase() || ''
        if (selectedCategory === 'manahari') return cat.includes('manahari') || cat.includes('origin')
        if (selectedCategory === 'school') return cat.includes('school') || cat.includes('academic')
        if (selectedCategory === 'places') return cat.includes('places') || cat.includes('travel')
        if (selectedCategory === 'korea') return cat.includes('korea') || cat.includes('south')
        if (selectedCategory === 'friends') return cat.includes('friend') || cat.includes('people')
        return cat.includes(selectedCategory)
      })

  return (
    <div className="space-y-12">
      
      {/* Literary Filter Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 py-2">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-sans tracking-wider uppercase transition-all duration-300 ${
                isActive
                  ? 'bg-accent text-background font-medium shadow-sm'
                  : 'bg-background-elevated border border-border/80 text-foreground-muted hover:text-foreground hover:border-accent/40'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* Masonry / Organic Staggered Columns */}
      <motion.div
        layout
        className="columns-1 sm:columns-2 lg:columns-3 gap-6 md:gap-8 space-y-6 md:space-y-8"
      >
        <AnimatePresence>
          {filteredItems.map((item, index) => {
            // Determine organic aspect ratio and subtle rotation based on index and item data
            const aspects: Array<'portrait' | 'landscape' | 'golden' | 'square'> = [
              'portrait',
              'landscape',
              'golden',
              'portrait',
              'landscape',
              'square',
            ]
            const aspect = (item.aspect as 'portrait' | 'landscape' | 'golden' | 'square') || aspects[index % aspects.length]
            const rotationDegree = index % 3 === 0 ? '-0.75deg' : index % 3 === 1 ? '0.75deg' : '0deg'

            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, delay: (index % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                style={{ transform: `rotate(${rotationDegree})` }}
                className="break-inside-avoid hover:!rotate-0 transition-transform duration-500"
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
      {filteredItems.length === 0 && (
        <div className="py-20 text-center text-foreground-muted font-sans text-sm">
          No memory fragments preserved in this category yet.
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
