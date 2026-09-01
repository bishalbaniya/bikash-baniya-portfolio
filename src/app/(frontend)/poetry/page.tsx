import type { Metadata } from 'next'
import { PoetryIntro } from '@/features/poetry/PoetryIntro'
import { PoetryList } from '@/features/poetry/PoetryList'
import { getPoems, getSiteSettings } from '@/lib/cms-queries'
import { buildMetadata } from '@/lib/seo'
import { getPoetryPageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const description = settings?.siteDescription || 'Poems and ghazals written across different chapters of my journey.'

  return buildMetadata({
    title: 'Poetry | Bikash Baniya',
    description,
    url: '/poetry',
    type: 'website',
  })
}

export default async function PoetryPage() {
  const poems = await getPoems()

  const structuredDataPromise = getPoetryPageStructuredData(
    poems.docs.map((poem) => ({
      title: poem.title,
      slug: poem.slug,
      excerpt: poem.excerpt || undefined,
    })),
  )

  return (
    <>
      <StructuredData scripts={structuredDataPromise} />
      <PoetryIntro />
      <PoetryList poems={poems.docs} />
    </>
  )
}
