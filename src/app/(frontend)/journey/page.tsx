import type { Metadata } from 'next'
import { JourneyIntro } from '@/features/journey/JourneyIntro'
import { TimelineWrapper } from '@/features/journey/TimelineWrapper'
import { JourneyChapter } from '@/features/journey/JourneyChapter'
import { JourneyPoetryInterlude } from '@/features/journey/JourneyPoetryInterlude'
import { JourneyClosing } from '@/features/journey/JourneyClosing'
import { Reveal } from '@/components/motion/Reveal'
import { getJourneyEntries } from '@/lib/cms-queries'

export const metadata: Metadata = {
  title: 'Journey | Bikash Baniya',
  description: 'The journey of Bikash Baniya from Manahari through school, study, poetry and the chapters still unfolding.',
}

export default async function JourneyPage() {
  const entries = await getJourneyEntries()

  return (
    <>
      <JourneyIntro />
      <TimelineWrapper>
        <div className="journey-chapters">
          {entries.docs.map((entry) => (
            <Reveal key={entry.id}>
              <JourneyChapter entry={entry} />
            </Reveal>
          ))}
          <JourneyPoetryInterlude />
        </div>
      </TimelineWrapper>
      <JourneyClosing />
    </>
  )
}
