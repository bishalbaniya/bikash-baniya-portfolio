import type { Metadata } from 'next'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { Eyebrow } from '@/components/typography/Eyebrow'
import Link from 'next/link'
import { getNotebookEntries, getSiteSettings } from '@/lib/cms-queries'
import { buildMetadata } from '@/lib/seo'
import { getNotebookPageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const description = settings?.siteDescription || 'Small thoughts and observations collected along the way.'

  return buildMetadata({
    title: 'Notebook | Bikash Baniya',
    description,
    url: '/notebook',
    type: 'website',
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

export default async function NotebookPage() {
  const { docs } = await getNotebookEntries()

  const structuredDataPromise = getNotebookPageStructuredData(
    docs.map((entry) => ({
      title: entry.title || 'Untitled',
      slug: entry.slug,
      content: entry.content,
      entryDate: entry.entryDate || undefined,
    })),
  )

  return (
    <>
      <StructuredData scripts={structuredDataPromise} />
      <Section spacing="chapter" className="bg-background">
        <Container width="narrow">
          <ScrollReveal>
            <Eyebrow>Notebook</Eyebrow>
            <h1 className="mt-4 font-display text-display-section font-medium">
              Small observations
            </h1>
            <p className="mt-6 text-lead text-foreground-muted">
              Brief thoughts, memories, and things noticed along the way.
            </p>
          </ScrollReveal>

          {docs.length === 0 ? (
            <ScrollReveal delay={80}>
              <p className="mt-12 text-body-copy text-foreground-muted">
                No entries yet.
              </p>
            </ScrollReveal>
          ) : (
            <div className="mt-12 space-y-10">
              {docs.map((entry, index) => (
                <ScrollReveal key={entry.id} delay={index * 60}>
                  <article>
                    <Link
                      href={`/notebook/${entry.slug}`}
                      className="group flex flex-col gap-2"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        {entry.title ? (
                          <h2 className="font-display text-heading font-medium text-foreground group-hover:text-accent transition-colors">
                            {entry.title}
                          </h2>
                        ) : null}
                        <time
                          dateTime={entry.entryDate || undefined}
                          className="text-caption text-foreground-muted"
                        >
                          {formatDate(entry.entryDate)}
                        </time>
                      </div>
                      {entry.location && (
                        <p className="text-caption text-foreground-muted">
                          {entry.location}
                        </p>
                      )}
                      <p className="text-body-copy text-foreground-muted line-clamp-3">
                        {entry.content}
                      </p>
                    </Link>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  )
}
