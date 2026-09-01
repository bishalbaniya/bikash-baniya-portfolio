import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow } from '@/components/typography/Eyebrow'
import Image from 'next/image'
import { getMediaUrl, getMediaAlt } from '@/lib/media'
import type { Profile } from '@/lib/cms-types'

type CurrentChapterProps = {
  profile?: Profile | null
}

export function CurrentChapter({ profile }: CurrentChapterProps) {
  const currentChapter = profile?.currentChapter
  const label = currentChapter?.label || 'South Korea'
  const description = currentChapter?.description
  const primaryImage = profile?.heroPortrait

  const primaryImageUrl = getMediaUrl(primaryImage)
  const primaryImageAlt = getMediaAlt(primaryImage)

  if (!description && !primaryImageUrl) return null

  return (
    <Section spacing="chapter" className="bg-background-cool">
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 lg:py-8">
            <Eyebrow className="text-accent">CURRENT CHAPTER</Eyebrow>
            <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl lg:text-5xl">
              {label}
            </h2>
            <p className="mt-6 font-display text-xl italic text-foreground-muted">
              Still learning. Still becoming.
            </p>
            {description && (
              <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
                {description}
              </p>
            )}
            <div className="mt-10">
              <TextLink href="/journey">Continue the journey</TextLink>
            </div>
          </div>
          {primaryImageUrl && (
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full rounded-sm border border-border bg-background overflow-hidden">
                <Image
                  src={primaryImageUrl}
                  alt={primaryImageAlt || label}
                  fill
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          )}
        </div>
      </Container>
    </Section>
  )
}
