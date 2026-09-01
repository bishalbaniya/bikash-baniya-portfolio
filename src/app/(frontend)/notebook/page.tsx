import type { Metadata } from 'next'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { ScrollReveal } from '@/components/common/ScrollReveal'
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
      <Section spacing="large" className="bg-background pt-4 sm:pt-6 pb-12 md:pb-16">
        <Container width="narrow">
          <ScrollReveal className="space-y-2 mb-6 sm:mb-8">
            <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-accent font-sans">
              Notebook
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground">
              Small observations
            </h1>
            <p className="text-sm sm:text-base text-foreground-muted leading-relaxed font-sans max-w-lg">
              Brief thoughts, memories, and things noticed along the way.
            </p>
          </ScrollReveal>

          {docs.length === 0 ? (
            <ScrollReveal delay={80}>
              <p className="mt-8 text-sm text-foreground-muted font-sans">
                No entries yet.
              </p>
            </ScrollReveal>
          ) : (
            <div className="space-y-6 sm:space-y-8">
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
