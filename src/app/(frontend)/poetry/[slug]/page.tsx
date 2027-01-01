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
  const slug = decodeURIComponent((await params).slug)
  const poem = await getPoemBySlug(slug)

  if (!poem) {
    return buildMetadata({
      title: 'Poem not found',
      url: `/poetry/${slug}`,
    })
  }

  const socialImageUrl = poem.cover_image || undefined
  const description = poem.first_line || poem.full_poem?.trim().slice(0, 160) || `${poem.title} by Bikash Baniya`

  return buildMetadata({
    title: poem.language === 'en'
      ? `${poem.title} — A Poem by Bikash Baniya`
      : `${poem.title} | Bikash Baniya`,
    absoluteTitle: true,
    description,
    image: socialImageUrl ? { url: socialImageUrl, width: 1200, height: 630 } : undefined,
    url: `/poetry/${encodeURIComponent(poem.slug)}`,
    type: 'article',
    locale: poem.language === 'ne' ? 'ne_NP' : 'en_US',
    modifiedTime: poem.updated_at || undefined,
    authorName: 'Bikash Baniya',
  })
}

export default async function PoetrySlugPage({ params }: PoetrySlugPageProps) {
  const slug = decodeURIComponent((await params).slug)
  const [poem, { docs: allPoems }, settings] = await Promise.all([
    getPoemBySlug(slug),
    getPoems(),
    getSiteSettings(),
  ])

  if (!poem) {
    notFound()
  }

  const index = allPoems.findIndex((p) => p.slug === slug)
  const previous = index > 0 ? allPoems[index - 1] : null
  const next = index < allPoems.length - 1 ? allPoems[index + 1] : null

  const structuredDataPromise = getPoemStructuredData(
    poem.title,
    poem.slug,
    poem.language,
    poem.full_poem,
    poem.written_at || null,
  )

  return (
    <>
      <StructuredData scripts={structuredDataPromise} />
      <PoemReader poem={poem} previous={previous} next={next} narrationVolume={settings?.narration_volume} />
    </>
  )
}
