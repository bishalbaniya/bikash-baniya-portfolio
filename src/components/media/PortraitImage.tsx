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
  maxWidth = 'max-w-[280px] sm:max-w-[310px]',
}: PortraitImageProps) {
  return (
    <div className={`memory-frame w-full ${maxWidth} transform rotate-[-0.75deg] hover:rotate-0 transition-transform duration-500 ${className}`}>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-stone-100">
        <SmartImage
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 280px, 320px"
          className="transition-transform duration-700 hover:scale-[1.025]"
        />
      </div>
      <div className="mt-2.5 px-1 flex items-center justify-between text-[11px] text-foreground-muted font-sans">
        <span className="italic truncate">{caption}</span>
        {location && <span className="text-foreground-faint shrink-0">· {location}</span>}
      </div>
    </div>
  )
}
