'use client'

import React from 'react'
import { SmartImage } from '@/components/media/SmartImage'

interface MemoryImageProps {
  src?: string | null
  alt: string
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'golden'
  caption?: string
  location?: string
  priority?: boolean
  className?: string
  onClick?: () => void
}

const aspectClasses = {
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[16/10]',
  golden: 'aspect-[3/2]',
}

export function MemoryImage({
  src,
  alt,
  aspectRatio = 'portrait',
  caption,
  location,
  priority = false,
  className = '',
  onClick,
}: MemoryImageProps) {
  return (
    <div
      data-cursor="image"
      onClick={onClick}
      className={`memory-frame group flex flex-col ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      <div className={`relative w-full overflow-hidden rounded-[1px] bg-transparent ${aspectClasses[aspectRatio]}`}>
        <SmartImage
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
      </div>

      {(caption || location) && (
        <div className="mt-2.5 flex items-baseline justify-between px-1 text-[11px] text-foreground-muted font-sans gap-2">
          {caption && <span className="truncate italic font-medium text-foreground">{caption}</span>}
          {location && <span className="text-foreground-faint shrink-0">· {location}</span>}
        </div>
      )}
    </div>
  )
}
