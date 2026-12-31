import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { SmartImage } from '@/components/media/SmartImage'
import { getNotebookEntryBySlug, getNotebookEntries } from '@/lib/cms-queries'
import { getMediaUrl, getMediaAlt, type MediaLike } from '@/lib/media'
import { buildMetadata } from '@/lib/seo'
import { getNotebookStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

type NotebookSlugPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const { docs } = await getNotebookEntries()
  return docs.map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: NotebookSlugPageProps): Promise<Metadata> {
  const slug = decodeURIComponent((await params).slug)
  const entry = await getNotebookEntryBySlug(slug)
  if (!entry) {
    return buildMetadata({
      title: 'Entry not found',
      url: `/notebook/${slug}`,
    })
  }
  const description = entry.content.slice(0, 180) || 'Notebook entry by Bikash Baniya.'
  const imageMedia = entry.image as MediaLike | undefined
  const imageUrl = imageMedia ? getMediaUrl(imageMedia) : undefined

  return buildMetadata({
    title: entry.title || 'Notebook',
    description,
    url: `/notebook/${encodeURIComponent(entry.slug)}`,
    type: 'article',
    image: imageUrl ? { url: imageUrl, width: 800, height: 500 } : undefined,
    publishedTime: entry.entryDate || undefined,
    authorName: 'Bikash Baniya',
  })
}

function formatDate(dateString: string | undefined | null): string {
  if (!dateString) return ''
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
  } catch {
    return dateString
  }
}

export default async function NotebookSlugPage({ params }: NotebookSlugPageProps) {
  const slug = decodeURIComponent((await params).slug)
  const entry = await getNotebookEntryBySlug(slug)

  if (!entry) {
    notFound()
  }

  const imageMedia = entry.image as MediaLike | undefined
  const imageUrl = imageMedia ? getMediaUrl(imageMedia) : undefined
  const imageAlt = imageMedia ? getMediaAlt(imageMedia, entry.title || 'Notebook entry image') : undefined

  const structuredDataPromise = getNotebookStructuredData(
    entry.title || null,
    entry.slug,
    entry.content,
    entry.entryDate || null,
  )

  return (
    <article className="reader" lang={entry.language || 'en'}>
      <StructuredData scripts={structuredDataPromise} />
      <Link className="under" href="/notebook">
        Notebook
      </Link>
      <h1>{entry.title}</h1>
      <p className="details">{[formatDate(entry.entryDate), entry.location].filter(Boolean).join(' · ')}</p>
      {imageUrl && (
        <SmartImage
          className="w-full h-auto mb-8"
          width={960}
          height={620}
          src={imageUrl}
          alt={imageAlt || ''}
        />
      )}
      <CMSRichText data={entry.content} />
    </article>
  )
}
