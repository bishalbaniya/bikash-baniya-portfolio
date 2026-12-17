import { ReadingList } from '@/components/common/ReadingList'
import type { Metadata } from 'next'
import { getPoems } from '@/lib/queries/poems'
import { getSiteSettings } from '@/lib/queries/settings'
import { buildMetadata } from '@/lib/seo'
import { getPoetryPageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const description = settings?.siteDescription || 'Poems and ghazals by Bikash Baniya.'

  return buildMetadata({
    title: 'Poetry',
    description,
    url: '/poetry',
    type: 'website',
  })
}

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
