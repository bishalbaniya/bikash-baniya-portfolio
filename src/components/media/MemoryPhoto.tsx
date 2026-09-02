'use client'

import React from 'react'
import { SmartImage } from './SmartImage'

interface MemoryPhotoProps {
  src?: string | null
  alt: string
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'golden' | 'auto'
  caption?: string
  date?: string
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

export function MemoryPhoto({
  src,
  alt,
  aspectRatio = 'auto',
  caption,
  date,
  location,
  priority = false,
  className = '',
  onClick,
}: MemoryPhotoProps) {
  const isFixedAspect = aspectRatio !== 'auto' && aspectClasses[aspectRatio]

  return (
    <div
      data-cursor="image"
      onClick={onClick}
      className={`memory-frame group flex flex-col ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {isFixedAspect ? (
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
      ) : (
        <div className="relative w-full overflow-hidden rounded-[1px] bg-transparent">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              className="w-full h-auto object-contain rounded-[1px] transition-transform duration-700 ease-out group-hover:scale-[1.025] block"
            />
          ) : (
            <div className="aspect-[4/5] w-full flex items-center justify-center bg-neutral-900/40 text-neutral-600 text-xs">
              No image
            </div>
          )}
        </div>
      )}

      {(caption || location || date) && (
        <div className="mt-2.5 flex items-baseline justify-between px-1 text-[11px] text-foreground-muted font-sans gap-2">
          {caption && <span className="truncate italic font-medium text-foreground">{caption}</span>}
          <div className="flex items-center gap-1.5 shrink-0 text-foreground-faint">
            {location && <span>{location}</span>}
            {location && date && <span>·</span>}
            {date && <span>{date}</span>}
          </div>
        </div>
      )}
    </div>
  )
}
