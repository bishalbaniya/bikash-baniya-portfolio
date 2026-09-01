import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { Reveal } from '@/components/motion/Reveal'
import Image from 'next/image'
import { getMediaUrl, getMediaAlt } from '@/lib/media'
import type { Profile } from '@/lib/cms-types'

type OriginSectionProps = {
  profile?: Profile | null
}

export function OriginSection({ profile }: OriginSectionProps) {
  const origin = profile?.origin
  const place = origin?.place
  const school = origin?.school
  const schoolLocation = origin?.schoolLocation
  const primaryImage = profile?.heroPortrait

  const primaryImageUrl = getMediaUrl(primaryImage)
  const primaryImageAlt = getMediaAlt(primaryImage)

  const metadataLine = [school, schoolLocation, place].filter(Boolean).join(' · ')
  const hasContent = metadataLine || primaryImageUrl

  if (!hasContent) return null

  return (
    <Section spacing="chapter" className="bg-background">
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {primaryImageUrl && (
            <Reveal delay={0} className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-h-[60vh] rounded-sm border border-border bg-background-elevated overflow-hidden md:max-h-none">
                <Image
                  src={primaryImageUrl}
                  alt={primaryImageAlt || 'Origin'}
                  fill
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </Reveal>
          )}
          <Reveal
            delay={80}
            className={
              primaryImageUrl
                ? 'lg:col-span-7'
                : 'lg:col-span-12'
            }
          >
            <div className="lg:py-8">
              <Eyebrow className="text-accent-secondary">CHAPTER 01</Eyebrow>
              <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
                Where it began.
              </h2>
              <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
                Before the distance, there was Manahari.
              </p>
              {metadataLine && (
                <p className="mt-6 text-sm text-accent-secondary">{metadataLine}</p>
              )}
              <div className="mt-10">
                <TextLink href="/journey">Explore the journey</TextLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
