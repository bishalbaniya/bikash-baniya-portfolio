import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PoemReader } from '@/features/poetry/PoemReader'
import { getPoemBySlug, getPoems } from '@/lib/cms-queries'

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
  if (!poem) {
    return {
      title: 'Poem not found | Bikash Baniya',
    }
  }
  return {
    title: `${poem.title} | Bikash Baniya`,
    description: poem.excerpt || 'A poem from Bikash Baniya.',
  }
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

  return <PoemReader poem={poem} previous={previous} next={next} />
}
