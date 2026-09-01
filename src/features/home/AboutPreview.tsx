import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { CMSRichText } from '@/components/cms/CMSRichText'
import Image from 'next/image'
import { getMediaUrl, getMediaAlt } from '@/lib/media'
import type { Profile } from '@/lib/cms-types'

type AboutPreviewProps = {
  profile?: Profile | null
}

export function AboutPreview({ profile }: AboutPreviewProps) {
  const heroPortrait = profile?.heroPortrait
  const heroPortraitUrl = getMediaUrl(heroPortrait)
  const heroPortraitAlt = getMediaAlt(heroPortrait)

  if (!profile?.shortIntroduction && !profile?.biography && !heroPortraitUrl) return null

  return (
    <Section spacing="large" className="bg-background-elevated">
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:order-last">
            {heroPortraitUrl && (
              <div className="relative aspect-[4/5] w-full rounded-sm border border-border bg-background overflow-hidden">
                <Image
                  src={heroPortraitUrl}
                  alt={heroPortraitAlt || 'Bikash Baniya'}
                  fill
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            )}
          </div>
          <div className="lg:col-span-7 lg:py-8">
            <Eyebrow>About</Eyebrow>
            <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
              A little about me.
            </h2>
            {profile?.shortIntroduction ? (
              <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
                {profile.shortIntroduction}
              </p>
            ) : profile?.biography ? (
              <CMSRichText
                data={profile.biography}
                className="text-base text-foreground-muted sm:text-lg"
              />
            ) : null}
            <div className="mt-10">
              <TextLink href="/about">More about me</TextLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
