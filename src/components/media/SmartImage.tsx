'use client'

import React, { useState } from 'react'
import Image, { type ImageProps } from 'next/image'

export interface SmartImageProps extends Omit<ImageProps, 'src'> {
  src?: string | null
  alt: string
  aspectRatioClass?: string
  fallbackSrc?: string
}

export function SmartImage({
  src,
  alt,
  fill = false,
  width,
  height,
  className = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  fallbackSrc,
  ...rest
}: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>()
  const imageSrc = !src || failedSrc === src ? fallbackSrc : src
  if (!imageSrc)
    return (
      <span role="img" aria-label={alt} className="block p-4 text-sm">
        {alt}
      </span>
    )
  const isSvgDataUrl = typeof imageSrc === 'string' && imageSrc.startsWith('data:image/svg+xml')

  // If it's an SVG data URL, prevent Next.js 'fill + width' or 'fill' conflict by rendering SVG directly or with explicit width/height
  if (isSvgDataUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={imageSrc} alt={alt} className={`w-full h-full object-cover ${className}`} />
    )
  }

  // When fill is used, do NOT pass width or height to Next.js Image
  if (fill) {
    return (
      <Image
        src={imageSrc}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${className}`}
        onError={() => setFailedSrc(src)}
        {...rest}
      />
    )
  }

  // When explicit width and height are provided
  return (
    <Image
      src={imageSrc}
      alt={alt}
      width={width || 600}
      height={height || 800}
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className}`}
      onError={() => setFailedSrc(src)}
      {...rest}
    />
  )
}
