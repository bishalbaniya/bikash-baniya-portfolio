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
  const description = settings?.siteDescription || 'Poems and ghazals written across different chapters of my journey.'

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
      
      <Section spacing="chapter" className="pt-8 sm:pt-12 md:pt-16 pb-16 md:pb-24">
        <Container width="wide" className="max-w-6xl lg:max-w-7xl">
          
          {/* Quiet Reading Room Header */}
          <ScrollReveal className="space-y-3 mb-10 md:mb-14">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-poetry-text font-normal tracking-tight">
              Words written along the way.
            </h1>
          </ScrollReveal>

          {/* Wide Asymmetric Poetry Archive List */}
          <div className="space-y-4">
            {poems.map((poem, index) => (
              <PoemCard key={poem.id || poem.slug} poem={poem} index={index} />
            ))}
          </div>

          {poems.length === 0 && (
            <div className="text-center py-16 text-poetry-muted text-sm font-sans">
              No poems preserved in this collection yet.
            </div>
          )}

        </Container>
      </Section>
    </div>
  )
}

