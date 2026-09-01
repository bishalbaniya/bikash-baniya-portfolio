import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PoemReader } from '@/components/poetry/PoemReader'
import { getPoemBySlug, getPoems } from '@/lib/queries/poems'
import { getSiteSettings } from '@/lib/queries/settings'
import { buildMetadata } from '@/lib/seo'
import { getPoemStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

type PoetrySlugPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const { docs: poems } = await getPoems()
  return poems.map((poem) => ({ slug: poem.slug }))
}

export async function generateMetadata({ params }: PoetrySlugPageProps): Promise<Metadata> {
  const { slug } = await params
  const [poem, settings] = await Promise.all([getPoemBySlug(slug), getSiteSettings()])

  if (!poem) {
    return buildMetadata({
      title: 'Poem not found | Bikash Baniya',
      url: `/poetry/${slug}`,
    })
  }

  const socialImageUrl = poem.cover_image || undefined
  const description = poem.first_line || settings?.siteDescription

  return buildMetadata({
    title: `${poem.title} | Bikash Baniya`,
    description,
    image: socialImageUrl
      ? { url: socialImageUrl, width: 1200, height: 630 }
      : undefined,
    url: `/poetry/${poem.slug}`,
    type: 'article',
    locale: poem.language === 'ne' ? 'ne_NP' : 'en_US',
    publishedTime: poem.written_at || undefined,
    authorName: 'Bikash Baniya',
  })
}

export default async function PoetrySlugPage({ params }: PoetrySlugPageProps) {
  const { slug } = await params
  const poem = await getPoemBySlug(slug)

  if (!poem) {
    notFound()
  }

  const { docs: allPoems } = await getPoems()
  const index = allPoems.findIndex((p) => p.slug === slug)
  const previous = index > 0 ? allPoems[index - 1] : null
  const next = index < allPoems.length - 1 ? allPoems[index + 1] : null

  const structuredDataPromise = getPoemStructuredData(
    poem.title,
    poem.slug,
    poem.first_line || null,
    poem.full_poem,
    poem.written_at || null,
  )

  return (
    <>
      <StructuredData scripts={structuredDataPromise} />
      <PoemReader poem={poem} previous={previous} next={next} />
    </>
  )
}
