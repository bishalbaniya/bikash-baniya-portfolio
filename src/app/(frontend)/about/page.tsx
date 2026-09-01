import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { MemoryImage } from '@/components/common/MemoryImage'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { getProfile } from '@/lib/queries/profile'
import { getSiteSettings } from '@/lib/queries/settings'
import { buildMetadata } from '@/lib/seo'
import Link from 'next/link'
import { ArrowRight, MapPin, Mail } from 'lucide-react'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const [profile, settings] = await Promise.all([getProfile(), getSiteSettings()])
  const description = profile?.introduction || settings?.siteDescription || 'A little about Bikash Baniya.'
  const portrait = profile?.profile_image || undefined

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
    authorName: profile?.full_name || 'Bikash Baniya',
  })
}

export default async function AboutPage() {
  const profile = await getProfile()
  const photoUrl = profile?.profile_image || '/images/profile-portrait.webp'

  return (
    <Section spacing="large" className="bg-background">
      <Container width="narrow">
        <div className="space-y-12">
          
          <ScrollReveal className="space-y-3">
            <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-accent font-sans">
              About
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground font-normal tracking-tight">
              A little about who I am.
            </h1>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 sm:gap-12 items-start">
            <ScrollReveal delay={60} className="sm:col-span-7 space-y-6">
              <div className="text-base sm:text-lg text-foreground-muted leading-relaxed font-sans space-y-4">
                {profile?.biography ? (
                  <CMSRichText data={profile.biography} />
                ) : profile?.introduction ? (
                  <p>{profile.introduction}</p>
                ) : (
                  <p>
                    I am Bikash Baniya, originally from Manahari, Makawanpur, Nepal, and currently continuing my undergraduate studies in South Korea.
                  </p>
                )}
              </div>

              {profile?.birth_place && (
                <div className="pt-2 flex items-center gap-2 text-xs text-foreground-faint font-sans">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  <span>Born & raised in {profile.birth_place}</span>
                </div>
              )}

              {profile?.contact_email && (
                <div className="pt-1 flex items-center gap-2 text-xs text-foreground-faint font-sans">
                  <Mail className="h-3.5 w-3.5 text-accent" />
                  <a href={`mailto:${profile.contact_email}`} className="hover:text-foreground transition-colors underline underline-offset-4">
                    {profile.contact_email}
                  </a>
                </div>
              )}
            </ScrollReveal>

            <ScrollReveal delay={120} className="sm:col-span-5 flex justify-center">
              <div className="w-full max-w-[260px]">
                <MemoryImage
                  src={photoUrl}
                  alt={profile?.full_name || 'Bikash Baniya'}
                  aspectRatio="portrait"
                  caption={profile?.full_name || 'Bikash Baniya'}
                  location={profile?.location || 'South Korea'}
                />
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={160} className="pt-8 border-t border-border/60 flex items-center justify-between">
            <Link
              href="/journey"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-accent hover:text-foreground font-medium transition-colors font-sans"
            >
              <span>Explore the journey</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </ScrollReveal>

        </div>
      </Container>
    </Section>
  )
}
