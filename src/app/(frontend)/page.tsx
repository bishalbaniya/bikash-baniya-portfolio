import { Suspense } from 'react'
import { IntentLink } from '@/components/common/IntentLink'
import { ReadingList } from '@/components/common/ReadingList'
import { SmartImage } from '@/components/media/SmartImage'
import { getSelections } from '@/lib/queries/home'
import { HomeHero } from '@/components/home/HomeHero'
import { getProfile } from '@/lib/queries/profile'
import { getSiteSettings } from '@/lib/queries/settings'
import { buildMetadata, homeDescription } from '@/lib/seo'
import { getHomepageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'
import type { Metadata } from 'next'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const [profile, settings] = await Promise.all([getProfile(), getSiteSettings()])
  const heroImage = profile?.profile_image
  const customTitle = settings?.seoDefaults?.metaTitle?.trim() || settings?.site_title?.trim()
  const title = !customTitle || customTitle === 'Bikash Baniya'
    ? 'Bikash Baniya | Nepali Poet and Writer'
    : customTitle
  const description = homeDescription(settings?.seoDefaults?.metaDescription || settings?.siteDescription)

  return buildMetadata({
    title,
    absoluteTitle: true,
    description,
    url: '/',
    image: heroImage
      ? {
          url: heroImage,
          width: 800,
          height: 1000,
        }
      : undefined,
    type: 'website',
    authorName: profile?.full_name || 'Bikash Baniya',
  })
}

export default async function Home() {
  const profile = await getProfile()
  return (
    <>
      <StructuredData scripts={getHomepageStructuredData()} />
      <HomeHero profile={profile} />
      <Suspense fallback={null}>
        <Selections />
      </Suspense>
    </>
  )
}

async function Selections() {
  const { poems, memories, notes } = await getSelections()
  return (
    <>
      {!!poems.length && (
        <section className="folio selection">
          <div className="folio-title">
            <h2>Selected poetry</h2>
            <IntentLink className="under" href="/poetry">
              All poetry
            </IntentLink>
          </div>
          <ReadingList items={poems} />
        </section>
      )}
      {!!memories.length && (
        <section className="folio">
          <div className="folio-title">
            <h2>Memories</h2>
            <IntentLink className="under" href="/memories">
              All memories
            </IntentLink>
          </div>
          <div className="prints">
            {memories.map((p) => (
              <IntentLink key={p.id} href="/memories">
                <figure>
                  <SmartImage
                    src={p.image}
                    width={500}
                    height={500}
                    alt={p.description || p.location || 'Photograph'}
                  />
                  <figcaption>{[p.description, p.location].filter(Boolean).join(' · ')}</figcaption>
                </figure>
              </IntentLink>
            ))}
          </div>
        </section>
      )}
      {!!notes.length && (
        <section className="folio">
          <div className="folio-title">
            <h2>Notebook</h2>
            <IntentLink className="under" href="/notebook">
              All entries
            </IntentLink>
          </div>
          <ReadingList items={notes} />
        </section>
      )}
    </>
  )
}
