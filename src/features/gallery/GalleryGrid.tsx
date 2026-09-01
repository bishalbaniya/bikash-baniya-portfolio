'use client'

import React, { useState } from 'react'
import type { GalleryItem } from './GalleryItem'
import { GalleryEmptyState } from './GalleryEmptyState'
import { motion, AnimatePresence } from 'framer-motion'
import { MemoryImage } from '@/components/common/MemoryImage'

type GalleryGridProps = {
  items: GalleryItem[]
}

const categories = [
  { id: 'all', label: 'All Fragments' },
  { id: 'manahari', label: 'Manahari' },
  { id: 'school', label: 'School Days' },
  { id: 'places', label: 'Places' },
  { id: 'korea', label: 'South Korea' },
  { id: 'friends', label: 'Friends & Encounters' },
]

function openViewer(index: number) {
  window.dispatchEvent(
    new CustomEvent('open-gallery-viewer', {
      detail: { index },
    }),
  )
}

export function GalleryGrid({ items }: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('all')

  if (!items.length) {
    return <GalleryEmptyState />
  }

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter((item) => item.category?.toLowerCase() === selectedCategory.toLowerCase())

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6 md:px-8 space-y-12">
        
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wider uppercase transition-all cursor-pointer font-sans ${
                  isActive
                    ? 'bg-accent text-background shadow-sm'
                    : 'bg-background-elevated border border-border/80 text-foreground-muted hover:text-foreground hover:border-accent/40'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => {
              const originalIndex = items.findIndex((orig) => orig.id === item.id)

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  className="w-full"
                >
                  <MemoryImage
                    src={item.src || ''}
                    alt={item.alt || item.title || 'Memory'}
                    aspectRatio="portrait"
                    caption={item.caption || item.title || undefined}
                    location={item.location || undefined}
                    onClick={() => openViewer(originalIndex >= 0 ? originalIndex : index)}
                  />
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-foreground-muted text-sm font-sans">
            No memories found in this category.
          </div>
        )}

      </div>
    </section>
  )
}
