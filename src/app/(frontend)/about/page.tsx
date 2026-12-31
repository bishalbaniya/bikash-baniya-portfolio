import { SmartImage } from '@/components/media/SmartImage'
import type { Metadata } from 'next'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { getProfile } from '@/lib/queries/profile'
import { getSiteSettings } from '@/lib/queries/settings'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile()
  const description = profile?.introduction || 'Meet Bikash Baniya, a poet from Manahari, Nepal, who writes in Nepali and English.'
  const portrait = profile?.secondary_image || profile?.profile_image || undefined

  return buildMetadata({
    title: 'About Bikash Baniya | Nepali Poet and Writer',
    absoluteTitle: true,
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
  const photo = profile?.secondary_image || profile?.profile_image
  const email = profile?.contact_email || (await getSiteSettings())?.contact_email
  return (
    <article className="opening about">
      <div>
        <h1>About</h1>
        <CMSRichText
          data={
            profile?.biography ||
            profile?.introduction ||
            'I grew up in Manahari, Makawanpur, Nepal. I’m continuing my undergraduate studies in South Korea and writing in Nepali and English.'
          }
        />
        {profile?.biography && profile.introduction && profile.introduction !== profile.biography && (
          <CMSRichText data={profile.introduction} />
        )}
        {!profile?.biography && !profile?.introduction && profile?.birth_place && (
          <p className="details">From {profile.birth_place}</p>
        )}
        {email && (
          <a className="under" href={'mailto:' + email}>
            {email}
          </a>
        )}
      </div>
      {photo && (
        <figure
          className="author-cutout"
          style={{ '--portrait-mask': 'url(' + JSON.stringify(photo) + ')' } as React.CSSProperties}
        >
          <SmartImage src={photo} fill unoptimized alt={profile?.full_name || 'Bikash Baniya'} />
        </figure>
      )}
    </article>
  )
}
