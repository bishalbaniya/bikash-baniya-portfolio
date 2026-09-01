export type GalleryItem = {
  id: string
  title?: string
  category: string
  location?: string
  capturedAt?: string
  caption?: string
  quoteOrThought?: string
  featured?: boolean
  aspect?: 'landscape' | 'portrait' | 'wide' | 'tall' | 'golden' | 'square'
  src?: string
  alt?: string
}

export type GalleryViewerItem = GalleryItem & {
  src?: string
  alt?: string
}
