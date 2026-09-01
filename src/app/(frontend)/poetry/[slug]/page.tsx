import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PoemReader } from '@/features/poetry/PoemReader'
import { getPoemBySlug, getPoems, getSiteSettings } from '@/lib/cms-queries'
import { getMediaUrl, type MediaLike } from '@/lib/media'
import { buildMetadata } from '@/lib/seo'
import { getPoemStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

type PoetrySlugPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const poems = await getPoems()
  return poems.docs.map((poem) => ({ slug: poem.slug }))
}

export async function generateMetadata({ params }: PoetrySlugPageProps): Promise<Metadata> {
  const { slug } = await params
  const poem = await getPoemBySlug(slug)
  const settings = await getSiteSettings()

  if (!poem) {
    return buildMetadata({
      title: 'Poem not found | Bikash Baniya',
      url: `/poetry/${slug}`,
    })
  }

  const coverImage = (poem as { coverImage?: unknown })?.coverImage
  const socialImageUrl = coverImage
    ? getMediaUrl(coverImage as MediaLike)
    : settings?.seoDefaults?.socialImage
      ? getMediaUrl(settings.seoDefaults.socialImage)
      : undefined

  const description = poem.excerpt || settings?.siteDescription

  return buildMetadata({
    title: `${poem.title} | Bikash Baniya`,
    description,
    image: socialImageUrl
      ? { url: socialImageUrl, width: 1200, height: 630 }
      : undefined,
    url: `/poetry/${poem.slug}`,
    type: 'article',
    locale: poem.language === 'ne' ? 'ne_NP' : poem.language === 'mixed' ? 'en-US' : 'en-US',
    publishedTime: poem.writtenAt || undefined,
    authorName: 'Bikash Baniya',
  })
}

export default async function PoetrySlugPage({ params }: PoetrySlugPageProps) {
  const { slug } = await params
  const poem = await getPoemBySlug(slug)

  if (!poem) {
    notFound()
  }

  const allPoems = await getPoems()
  const index = allPoems.docs.findIndex((p) => p.slug === slug)
  const previous = index > 0 ? allPoems.docs[index - 1] : undefined
  const next = index < allPoems.docs.length - 1 ? allPoems.docs[index + 1] : undefined

  const structuredDataPromise = getPoemStructuredData(
    poem.title,
    poem.slug,
    poem.excerpt || null,
    poem.body,
    poem.writtenAt || null,
  )

  return (
    <>
      <StructuredData scripts={structuredDataPromise} />
      <PoemReader poem={poem} previous={previous} next={next} />
    </>
  )
}
