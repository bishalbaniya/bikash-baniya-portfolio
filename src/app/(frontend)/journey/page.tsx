import type { Metadata } from 'next'
import { JourneyIntro } from '@/features/journey/JourneyIntro'
import { TimelineWrapper } from '@/features/journey/TimelineWrapper'
import { JourneyChapter } from '@/features/journey/JourneyChapter'
import { JourneyPoetryInterlude } from '@/features/journey/JourneyPoetryInterlude'
import { JourneyStickyTimeline } from '@/features/journey/JourneyStickyTimeline'
import { getJourneyEntries, getJourneyRelatedContent } from '@/lib/queries/journey'
import { getSiteSettings, getJourneyFeaturedPoem } from '@/lib/cms-queries'
import { buildMetadata } from '@/lib/seo'
import { getJourneyStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const description =
    settings?.siteDescription ||
    'The journey of Bikash Baniya from Manahari through school, study, poetry and the chapters still unfolding.'
  return buildMetadata({
    title: 'Journey | Bikash Baniya',
    description,
    url: '/journey',
    type: 'website',
  })
}

export default async function JourneyPage() {
  const [entries, journeyPoem] = await Promise.all([
    getJourneyEntries(),
    getJourneyFeaturedPoem(),
  ])

  // Resolve related content from uuid[] arrays already stored on each entry
  const relationsMap = await Promise.all(
    entries.docs.map((entry) =>
      getJourneyRelatedContent(entry).catch(() => ({ poems: [], memories: [], notebook: [] })),
    ),
  )

  const structuredDataPromise = getJourneyStructuredData(
    entries.docs.map((entry) => ({
      title: entry.title,
      slug: entry.slug,
      summary: entry.short_story || undefined,
    })),
  )

  return (
    <div className="bg-journey-bg text-journey-text min-h-screen">
      <StructuredData scripts={structuredDataPromise} />
      <JourneyIntro />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8 md:px-12">
        <div className="flex gap-0 lg:gap-8 items-start">
          <JourneyStickyTimeline entries={entries.docs} />

          <div className="flex-1 min-w-0">
            <TimelineWrapper>
              <div className="journey-chapters space-y-12">
                {entries.docs.map((entry, index) => (
                  <JourneyChapter
                    key={entry.id}
                    entry={entry}
                    index={index}
                    relations={relationsMap[index]}
                  />
                ))}
              </div>
            </TimelineWrapper>
          </div>
        </div>
      </div>

      <JourneyPoetryInterlude poem={journeyPoem} />
    </div>
  )
}
