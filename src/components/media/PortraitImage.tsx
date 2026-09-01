'use client'

import React from 'react'
import { SmartImage } from './SmartImage'

interface PortraitImageProps {
  src?: string | null
  alt: string
  caption?: string
  location?: string
  priority?: boolean
  className?: string
  maxWidth?: string
}

export function PortraitImage({
  src,
  alt,
  caption = 'Bikash Baniya',
  location,
  priority = false,
  className = '',
  maxWidth = 'max-w-[260px] sm:max-w-[290px]',
}: PortraitImageProps) {
  return (
    <div
      data-cursor="image"
      className={`memory-frame w-full ${maxWidth} transform rotate-[-0.75deg] hover:rotate-[0.5deg] hover:scale-[1.025] transition-all duration-500 cursor-pointer ${className}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1px] bg-transparent">
        <SmartImage
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 280px, 320px"
          className="transition-transform duration-700 hover:scale-[1.03]"
        />
      </div>
      <div className="mt-2.5 px-1 flex items-center justify-between text-[11px] text-foreground-muted font-sans">
        <span className="italic truncate">{caption}</span>
        {location && <span className="text-foreground-faint shrink-0">· {location}</span>}
      </div>
    </div>
  )
}
