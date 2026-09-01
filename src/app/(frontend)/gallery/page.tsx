import type { Metadata } from 'next'
import { GalleryIntro } from '@/features/gallery/GalleryIntro'
import { GalleryGrid } from '@/features/gallery/GalleryGrid'
import { GalleryViewerClient } from '@/features/gallery/GalleryViewerClient'
import type { GalleryItem } from '@/features/gallery/GalleryItem'
import { getGalleryItems } from '@/lib/cms-queries'
import { getMediaUrl, getMediaAlt, type MediaLike } from '@/lib/media'
import type { GalleryItems } from '@/lib/cms-types'

export const metadata: Metadata = {
  title: 'Fragments | Bikash Baniya',
  description: 'Places, people and ordinary days from different chapters of my journey.',
}

function mapGalleryItem(item: GalleryItems): GalleryItem {
  const media = item.image as MediaLike
  return {
    id: String(item.id),
    title: item.title || item.category,
    category: item.category,
    location: item.location || undefined,
    capturedAt: item.capturedAt || undefined,
    caption: item.caption || undefined,
    quoteOrThought: item.quoteOrThought || undefined,
    featured: item.featured,
    aspect: 'landscape',
    src: getMediaUrl(media),
    alt: getMediaAlt(media) || item.title || item.category,
  }
}

export default async function GalleryPage() {
  const items = await getGalleryItems()
  const galleryItems = items.docs.map(mapGalleryItem)

  const featured = galleryItems.find((item) => item.featured)

  const orderedGalleryItems = featured
    ? [
        featured,
        ...galleryItems.filter((item) => item.id !== featured.id),
      ]
    : galleryItems

  return (
    <>
      <GalleryIntro />
      <GalleryGrid items={orderedGalleryItems} />
      <GalleryViewerClient items={orderedGalleryItems} />
    </>
  )
}
