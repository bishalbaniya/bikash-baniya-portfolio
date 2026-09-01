'use client'

import React from 'react'
import { SmartImage } from './SmartImage'

interface CoverImageProps {
  src?: string | null
  alt: string
  aspectRatio?: 'book' | 'golden' | 'wide'
  className?: string
  priority?: boolean
}

const aspectClasses = {
  book: 'aspect-[3/4]',
  golden: 'aspect-[2/3]',
  wide: 'aspect-[16/9]',
}

export function CoverImage({
  src,
  alt,
  aspectRatio = 'book',
  className = '',
  priority = false,
}: CoverImageProps) {
  if (!src) return null

  return (
    <div className={`relative overflow-hidden rounded-md border border-border/80 bg-background-elevated shadow-soft ${aspectClasses[aspectRatio]} ${className}`}>
      <SmartImage
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="transition-transform duration-700 hover:scale-[1.02]"
      />
    </div>
  )
}
