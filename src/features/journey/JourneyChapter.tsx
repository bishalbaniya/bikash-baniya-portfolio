import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import Image from 'next/image'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { getMediaUrl, getMediaAlt } from '@/lib/media'
import type { JourneyEntries } from '@/lib/cms-types'

type JourneyChapterProps = {
  entry: JourneyEntries
}

const chapterLabels: Record<string, string> = {
  'manahari': 'Chapter 01',
  'school-years': 'Chapter 02',
  'growing-years': 'Chapter 03',
  'leaving-home': 'Chapter 04',
  'south-korea': 'Chapter 05',
  'still-writing': 'Chapter 06',
}

const chapterAccentColors: Record<string, string> = {
  'manahari': 'text-accent-secondary',
  'school-years': 'text-accent',
  'growing-years': 'text-accent',
  'leaving-home': 'text-accent',
  'south-korea': 'text-accent',
  'still-writing': 'text-accent-warm',
}

function renderStory(story: JourneyEntries['story']) {
  if (!story) return null
  return (
    <CMSRichText
      data={story}
      className="text-base text-foreground-muted sm:text-lg"
    />
  )
}

export function JourneyChapter({ entry }: JourneyChapterProps) {
  const label = chapterLabels[entry.chapter] || 'Chapter'
  const accentClass = chapterAccentColors[entry.chapter] || 'text-accent'
  const imageUrl = getMediaUrl(entry.primaryImage)
  const imageAlt = getMediaAlt(entry.primaryImage)
  const isSouthKorea = entry.chapter === 'south-korea'

  const spacing =
    entry.chapter === 'south-korea' ||
    entry.chapter === 'still-writing'
      ? 'chapter'
      : 'large'
  const bgClass = isSouthKorea ? 'bg-background-cool' : 'bg-background'

  return (
    <Section spacing={spacing} className={bgClass}>
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {imageUrl && entry.chapter !== 'school-years' && entry.chapter !== 'growing-years' && entry.chapter !== 'south-korea' ? (
            <>
              <div className="lg:col-span-7">
                <div className="relative aspect-[4/5] w-full max-h-[60vh] rounded-sm border border-border bg-background-elevated md:max-h-none overflow-hidden">
                  <Image src={imageUrl} alt={imageAlt || entry.title} fill width={800} height={1000} loading="lazy" className="object-cover" sizes="(max-width: 1024px) 100vw, 60vw" />
                </div>
              </div>
              <div className="lg:col-span-5 lg:py-8">
                <Eyebrow className={accentClass}>{label}</Eyebrow>
                <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
                  {entry.title}
                </h2>
                {entry.yearLabel && (
                  <p className="mt-4 text-sm text-accent">{entry.yearLabel}</p>
                )}
                {entry.summary && (
                  <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
                    {entry.summary}
                  </p>
                )}
                {renderStory(entry.story)}
                {entry.institution && (
                  <p className="mt-8 text-sm text-foreground-muted">{entry.institution}</p>
                )}
                {entry.location && (
                  <p className="mt-2 text-sm text-foreground-muted">{entry.location}</p>
                )}
                {entry.academicResult && entry.academicResult.label && entry.academicResult.value && (
                  <div className="mt-6 rounded-sm border border-border bg-background-elevated p-6 text-center">
                    <p className="text-sm text-foreground-muted">{entry.academicResult.label}</p>
                    <p className="mt-2 text-xl font-display text-accent">{entry.academicResult.value}</p>
                  </div>
                )}
              </div>
            </>
          ) : imageUrl && (entry.chapter === 'school-years' || entry.chapter === 'growing-years' || entry.chapter === 'south-korea') ? (
            <>
              <div className="lg:col-span-5 lg:py-8">
                <Eyebrow className={accentClass}>{label}</Eyebrow>
                <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
                  {entry.title}
                </h2>
                {entry.yearLabel && (
                  <p className="mt-4 text-sm text-accent">{entry.yearLabel}</p>
                )}
                {entry.summary && (
                  <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
                    {entry.summary}
                  </p>
                )}
                {renderStory(entry.story)}
                {entry.institution && (
                  <p className="mt-8 text-sm text-foreground-muted">{entry.institution}</p>
                )}
                {entry.location && (
                  <p className="mt-2 text-sm text-foreground-muted">{entry.location}</p>
                )}
                {entry.academicResult && entry.academicResult.label && entry.academicResult.value && (
                  <div className="mt-6 rounded-sm border border-border bg-background-elevated p-6 text-center">
                    <p className="text-sm text-foreground-muted">{entry.academicResult.label}</p>
                    <p className="mt-2 text-xl font-display text-accent">{entry.academicResult.value}</p>
                  </div>
                )}
              </div>
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/9] w-full max-h-[50vh] rounded-sm border border-border bg-background md:max-h-none overflow-hidden">
                  <Image src={imageUrl} alt={imageAlt || entry.title} fill width={800} height={450} loading="lazy" className="object-cover" sizes="(max-width: 1024px) 100vw, 60vw" />
                </div>
              </div>
            </>
          ) : (
            <div className="lg:col-span-12 lg:py-8 text-center">
              <Eyebrow className={accentClass}>{label}</Eyebrow>
              <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
                {entry.title}
              </h2>
              {entry.yearLabel && (
                <p className="mt-4 text-sm text-accent">{entry.yearLabel}</p>
              )}
              {entry.summary && (
                <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
                  {entry.summary}
                </p>
              )}
              {renderStory(entry.story)}
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}
