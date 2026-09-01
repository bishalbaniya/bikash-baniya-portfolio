export type MediaLike =
  | {
      url?: string | null
      filename?: string | null
      alt?: string | null
      mimeType?: string | null
    }
  | string
  | number
  | null
  | undefined

export function getMediaUrl(media: MediaLike): string | undefined {
  if (!media) return undefined

  if (typeof media === 'string') {
    return media
  }

  if (typeof media === 'number') {
    return undefined
  }

  if (media.url) {
    return media.url
  }

  if (media.filename) {
    return `/api/media/file/${media.filename}`
  }

  return undefined
}

export function getMediaAlt(
  media: MediaLike,
  fallback = '',
): string {
  if (!media || typeof media === 'string' || typeof media === 'number') {
    return fallback
  }

  return media.alt || fallback
}
