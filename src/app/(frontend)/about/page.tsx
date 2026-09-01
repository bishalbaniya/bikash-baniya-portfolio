import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { getSiteProfile, getSiteSettings } from '@/lib/cms-queries'
import { getMediaUrl } from '@/lib/media'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()])
  const description = profile?.shortIntroduction || settings?.siteDescription || 'A little about Bikash Baniya.'
  const portrait = profile?.heroPortrait
    ? getMediaUrl(profile.heroPortrait)
    : undefined

  return buildMetadata({
    title: 'About | Bikash Baniya',
    description,
    url: '/about',
    image: portrait
      ? {
          url: portrait,
          width: 800,
          height: 1000,
        }
      : undefined,
    type: 'website',
    authorName: profile?.fullName || 'Bikash Baniya',
  })
}

export default async function AboutPage() {
  const profile = await getSiteProfile()

  return (
    <Section spacing="large" className="bg-background">
      <Container width="narrow">
        <Eyebrow>About</Eyebrow>
        <h1 className="mt-6 font-display text-display-section font-medium">
          A little about me.
        </h1>
        <div className="mt-10">
          {profile?.biography ? (
            <CMSRichText
              data={profile.biography}
              className="text-body-copy text-foreground-muted"
            />
          ) : profile?.shortIntroduction ? (
            <p className="text-body-copy text-foreground-muted">
              {profile.shortIntroduction}
            </p>
          ) : null}
        </div>
        <div className="mt-10">
          <TextLink href="/journey">Continue the journey</TextLink>
        </div>
      </Container>
    </Section>
  )
}
