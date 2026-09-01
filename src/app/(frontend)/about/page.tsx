import type { Metadata } from 'next'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { MemoryPhoto } from '@/components/media/MemoryPhoto'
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
  const email = profile?.contact_email || 'bikashbaniya@example.com'

  return (
    <Section spacing="large" className="bg-background pt-10 sm:pt-14 md:pt-18 pb-16 md:pb-24">
      <Container width="wide" className="max-w-5xl">
        <div className="space-y-12">
          
          {/* Side-by-Side Editorial Grid (Image Left, Content Right on Desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
            
            {/* Left Column: Framed Archival Portrait */}
            <ScrollReveal className="md:col-span-5 flex justify-center md:justify-start">
              <div className="w-full max-w-[320px] transform md:rotate-[-1deg] hover:rotate-0 transition-transform duration-500 rounded-md bg-[#FCFBF8] p-2 border border-[#C9C3B9] shadow-photo">
                <MemoryPhoto
                  src={photoUrl}
                  alt={profile?.full_name || 'Bikash Baniya'}
                  aspectRatio="portrait"
                  caption={profile?.full_name || 'Bikash Baniya'}
                  location={profile?.location || 'South Korea'}
                />
              </div>
            </ScrollReveal>

            {/* Right Column: About Content & Contact */}
            <ScrollReveal delay={60} className="md:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-accent font-sans">
                  About
                </span>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground font-normal tracking-tight">
                  A little about who I am.
                </h1>
              </div>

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

              {/* Styled Contact Section & Email Button */}
              <div className="pt-6 border-t border-border/60 space-y-4">
                <p className="text-xs uppercase tracking-wider font-sans font-medium text-foreground-faint">
                  Reach Out
                </p>
                
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-accent bg-accent/10 px-5 py-2 text-xs font-sans font-medium uppercase tracking-wider text-accent hover:bg-accent hover:text-white transition-all shadow-sm"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Send an Email</span>
                  </a>

                  <a
                    href={`mailto:${email}`}
                    className="text-xs text-foreground-muted hover:text-foreground font-sans transition-colors"
                  >
                    {email}
                  </a>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-accent hover:text-foreground font-medium transition-colors font-sans"
                >
                  <span>Explore the journey</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

            </ScrollReveal>

          </div>

        </div>
      </Container>
    </Section>
  )
}
