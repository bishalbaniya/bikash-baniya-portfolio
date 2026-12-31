import type { Metadata } from 'next'
import { GalleryGrid } from '@/features/gallery/GalleryGrid'
import type { GalleryItem } from '@/features/gallery/GalleryItem'
import { getMemories } from '@/lib/queries/memories'
import { buildMetadata } from '@/lib/seo'
import { getGalleryStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export const metadata: Metadata = buildMetadata({
  title: 'Memories',
  description: 'Browse photographs by Bikash Baniya, with captions and locations from the places he has lived and visited.',
  url: '/memories',
})

export default async function MemoriesPage() {
  const { docs } = await getMemories()
  const galleryItems: GalleryItem[] = docs.map((m) => ({
    id: m.id,
    caption: m.description || undefined,
    location: m.location || undefined,
    src: m.image,
    featured: m.is_featured,
  }))
  const featured = galleryItems.find((item) => item.featured)

  const orderedGalleryItems = featured
    ? [featured, ...galleryItems.filter((item) => item.id !== featured.id)]
    : galleryItems

  const structuredDataPromise = getGalleryStructuredData(
    'Memories',
    '/memories',
    orderedGalleryItems.map((item) => ({
      url: item.src || '',
      caption: item.caption || item.location,
    })),
  )

  return (
    <div className="shelf wide">
      <h1>Memories</h1>
      <StructuredData scripts={structuredDataPromise} />
      <GalleryGrid items={orderedGalleryItems} />
    </div>
  )
}
