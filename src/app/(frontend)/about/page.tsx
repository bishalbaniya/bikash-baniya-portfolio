import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { getSiteProfile } from '@/lib/cms-queries'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getSiteProfile()
  return {
    title: 'About | Bikash Baniya',
    description: profile?.shortIntroduction || 'A little about Bikash Baniya.',
  }
}

export default async function AboutPage() {
  const profile = await getSiteProfile()

  return (
    <Section spacing="large" className="bg-background">
      <Container width="narrow">
        <Eyebrow>About</Eyebrow>
        <h1 className="mt-6 font-display text-4xl leading-display tracking-tight sm:text-5xl">
          A little about me.
        </h1>
        <div className="mt-10">
          {profile?.biography ? (
            <CMSRichText
              data={profile.biography}
              className="text-base text-foreground-muted sm:text-lg"
            />
          ) : profile?.shortIntroduction ? (
            <p className="text-base leading-body text-foreground-muted sm:text-lg">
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
