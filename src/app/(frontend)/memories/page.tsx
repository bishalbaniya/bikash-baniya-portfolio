import type { Metadata } from 'next'
import { GalleryGrid } from '@/features/gallery/GalleryGrid'
import type { GalleryItem } from '@/features/gallery/GalleryItem'
import { getMemories } from '@/lib/queries/memories'
import { getSiteSettings } from '@/lib/queries/settings'
import { buildMetadata } from '@/lib/seo'
import { getGalleryStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const description =
    settings?.siteDescription || 'A collection of places, faces, and moments from Bikash Baniya.'

  return buildMetadata({
    title: 'Memories',
    description,
    url: '/memories',
    type: 'website',
  })
}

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
