import { ReadingList } from '@/components/common/ReadingList'
import type { Metadata } from 'next'
import { getPoems } from '@/lib/queries/poems'
import { buildMetadata } from '@/lib/seo'
import { getPoetryPageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export const metadata: Metadata = buildMetadata({
  title: 'Nepali and English Poetry',
  description: 'Read original poems by Bikash Baniya in Nepali and English, with audio readings and translations where available.',
  url: '/poetry',
})

export default async function PoetryPage() {
  const { docs: poems } = await getPoems()

  const structuredDataPromise = getPoetryPageStructuredData(
    poems.map((poem) => ({
      title: poem.title,
      slug: poem.slug,
      excerpt: poem.first_line || undefined,
    })),
  )

  return (
    <section className="shelf">
      <StructuredData scripts={structuredDataPromise} />
      <h1>Poetry</h1>
      <ReadingList items={poems} />
    </section>
  )
}
