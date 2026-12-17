'use client'

import React from 'react'
import type { GalleryItem } from './GalleryItem'
import { GalleryEmptyState } from './GalleryEmptyState'
import { MasonryGallery } from '@/components/gallery/MasonryGallery'

type GalleryGridProps = {
  items: GalleryItem[]
}

export function GalleryGrid({ items }: GalleryGridProps) {
  if (!items.length) {
    return <GalleryEmptyState />
  }

  return (
    <section className="pt-4 pb-12 sm:pt-6 sm:pb-16">
      <div className="w-full">
        <MasonryGallery items={items} />
      </div>
    </section>
  )
}
