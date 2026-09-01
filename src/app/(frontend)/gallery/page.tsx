import type { Metadata } from 'next'
import { GalleryIntro } from '@/features/gallery/GalleryIntro'
import { GalleryGrid } from '@/features/gallery/GalleryGrid'
import { GalleryViewerClient } from '@/features/gallery/GalleryViewerClient'
import type { GalleryItem } from '@/features/gallery/GalleryItem'
import { getGalleryItems, getSiteSettings } from '@/lib/cms-queries'
import { getMediaUrl, getMediaAlt, type MediaLike } from '@/lib/media'
import type { GalleryItems } from '@/lib/cms-types'
import { buildMetadata } from '@/lib/seo'
import { getGalleryStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const description = settings?.siteDescription || 'Places, people and ordinary days from different chapters of my journey.'

  return buildMetadata({
    title: 'Fragments | Bikash Baniya',
    description,
    url: '/gallery',
    type: 'website',
  })
}

function mapGalleryItem(item: GalleryItems, index: number): GalleryItem {
  const media = item.image as MediaLike
  const aspects: Array<'portrait' | 'landscape' | 'golden' | 'square'> = [
    'portrait',
    'landscape',
    'golden',
    'portrait',
    'landscape',
    'square',
  ]
  const aspect = aspects[index % aspects.length]

  return {
    id: String(item.id),
    title: item.title || item.category,
    category: item.category,
    location: item.location || undefined,
    capturedAt: item.capturedAt || undefined,
    caption: item.caption || undefined,
    quoteOrThought: item.quoteOrThought || undefined,
    featured: item.featured,
    aspect,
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

  const structuredDataPromise = getGalleryStructuredData(
    'Fragments',
    '/gallery',
    orderedGalleryItems.map((item) => ({
      url: item.src || '',
      caption: item.caption || item.title || item.category || undefined,
    })),
  )

  return (
    <div className="bg-gallery-bg text-gallery-text min-h-screen pb-16">
      <StructuredData scripts={structuredDataPromise} />
      <GalleryIntro />
      <GalleryGrid items={orderedGalleryItems} />
      <GalleryViewerClient items={orderedGalleryItems} />
    </div>
  )
}
