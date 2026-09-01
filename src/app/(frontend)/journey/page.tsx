import type { Metadata } from 'next'
import { JourneyIntro } from '@/features/journey/JourneyIntro'
import { TimelineWrapper } from '@/features/journey/TimelineWrapper'
import { JourneyChapter } from '@/features/journey/JourneyChapter'
import { JourneyPoetryInterlude } from '@/features/journey/JourneyPoetryInterlude'
import { JourneyClosing } from '@/features/journey/JourneyClosing'
import { Reveal } from '@/components/motion/Reveal'
import { getJourneyEntries, getSiteSettings } from '@/lib/cms-queries'
import { buildMetadata } from '@/lib/seo'
import { getJourneyStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const description = settings?.siteDescription || 'The journey of Bikash Baniya from Manahari through school, study, poetry and the chapters still unfolding.'
  
  return buildMetadata({
    title: 'Journey | Bikash Baniya',
    description,
    url: '/journey',
    type: 'website',
  })
}

export default async function JourneyPage() {
  const entries = await getJourneyEntries()

  const structuredDataPromise = getJourneyStructuredData(
    entries.docs.map((entry) => ({
      title: entry.title,
      slug: entry.slug,
      summary: entry.summary || undefined,
    })),
  )

  return (
    <>
      <StructuredData scripts={structuredDataPromise} />
      <JourneyIntro />
      <TimelineWrapper>
        <div className="journey-chapters">
          {entries.docs.map((entry, index) => (
            <Reveal key={entry.id}>
              <JourneyChapter entry={entry} index={index} />
            </Reveal>
          ))}
          <JourneyPoetryInterlude />
        </div>
      </TimelineWrapper>
      <JourneyClosing />
    </>
  )
}
