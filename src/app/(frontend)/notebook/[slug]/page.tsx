import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { TextLink } from '@/components/ui/TextLink'
import Image from 'next/image'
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
  const { slug } = await params
  const entry = await getNotebookEntryBySlug(slug)
  if (!entry) {
    return buildMetadata({
      title: 'Entry not found | Bikash Baniya',
      url: `/notebook/${slug}`,
    })
  }
  const description = entry.content || 'Notebook entry by Bikash Baniya.'
  const imageMedia = entry.image as MediaLike | undefined
  const imageUrl = imageMedia ? getMediaUrl(imageMedia) : undefined

  return buildMetadata({
    title: `${entry.title || 'Notebook'} | Bikash Baniya`,
    description,
    url: `/notebook/${entry.slug}`,
    type: 'article',
    image: imageUrl
      ? { url: imageUrl, width: 800, height: 500 }
      : undefined,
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
  const { slug } = await params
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
    <Section spacing="chapter" className="bg-background">
      <StructuredData scripts={structuredDataPromise} />
      <Container width="reading">
        <Reveal>
          <article>
            <Eyebrow>Notebook</Eyebrow>
            {entry.title && (
              <h1 className="mt-4 font-display text-display-section font-medium">
                {entry.title}
              </h1>
            )}
            <div className="mt-6 flex flex-wrap gap-4 text-caption text-foreground-muted">
              {entry.entryDate && (
                <time dateTime={entry.entryDate}>
                  {formatDate(entry.entryDate)}
                </time>
              )}
              {entry.location && <span>{entry.location}</span>}
            </div>

            {imageUrl && (
              <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-border">
                <Image
                  src={imageUrl}
                  alt={imageAlt || ''}
                  fill
                  width={800}
                  height={500}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 640px"
                />
              </div>
            )}

            <div className="mt-8 text-body-copy text-foreground-muted">
              <CMSRichText data={entry.content} />
            </div>
          </article>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <TextLink href="/notebook" onClick={() => {}}>Back to notebook</TextLink>
        </Reveal>
      </Container>
    </Section>
  )
}
