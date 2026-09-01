import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { PoemCard } from '@/components/poetry/PoemCard'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { getPoems } from '@/lib/queries/poems'
import { getSiteSettings } from '@/lib/queries/settings'
import { buildMetadata } from '@/lib/seo'
import { getPoetryPageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const description = settings?.siteDescription || 'Manuscript verses and ghazals written across different chapters of my journey.'

  return buildMetadata({
    title: 'Poetry | Bikash Baniya',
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
    <div className="bg-poetry-bg text-poetry-text min-h-screen">
      <StructuredData scripts={structuredDataPromise} />
      
      <Section spacing="chapter">
        <Container width="reading" className="max-w-3xl">
          
          {/* Manuscript Header */}
          <ScrollReveal className="text-center space-y-4 mb-16 border-b border-poetry-border pb-10">
            <span className="text-[11px] font-sans font-medium tracking-[0.25em] uppercase text-poetry-accent">
              Manuscript Archive · कविता र गजल
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-poetry-text font-normal tracking-tight">
              Words written along the way.
            </h1>
            <p className="text-base sm:text-lg text-poetry-muted leading-relaxed font-sans max-w-lg mx-auto">
              Some verses remained in the valleys where they were written; others crossed borders and oceans.
            </p>
          </ScrollReveal>

          {/* Poetry Manuscript List */}
          <div className="space-y-4">
            {poems.map((poem, index) => (
              <PoemCard key={poem.id || poem.slug} poem={poem} index={index} />
            ))}
          </div>

          {poems.length === 0 && (
            <div className="text-center py-16 text-poetry-muted text-sm font-sans">
              No manuscript verses preserved in this archive yet.
            </div>
          )}

        </Container>
      </Section>
    </div>
  )
}
