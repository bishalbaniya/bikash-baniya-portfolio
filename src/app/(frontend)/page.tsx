import Link from 'next/link'
import { ReadingList } from '@/components/common/ReadingList'
import { SmartImage } from '@/components/media/SmartImage'
import { getNotebookEntries } from '@/lib/cms-queries'
import { getMemories } from '@/lib/queries/memories'
import { getPoems } from '@/lib/queries/poems'
import { HomeHero } from '@/components/home/HomeHero'
import { getProfile } from '@/lib/queries/profile'
import { getSiteSettings } from '@/lib/queries/settings'
import { buildMetadata } from '@/lib/seo'
import { getHomepageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'
import type { Metadata } from 'next'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const [profile, settings] = await Promise.all([getProfile(), getSiteSettings()])
  const heroImage = profile?.profile_image
  const description =
    profile?.introduction ||
    settings?.siteDescription ||
    settings?.seoDefaults?.metaDescription ||
    'Poems, memories and notes by Bikash Baniya.'

  return buildMetadata({
    title: settings?.site_title || profile?.full_name?.trim() || 'Bikash Baniya',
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
    twitterHandle: 'bikashbaniya',
  })
}

export default async function Home() {
  const [profile, poetry, settings, notes, all] = await Promise.all([
    getProfile(),
    getPoems(),
    getSiteSettings(),
    getNotebookEntries(),
    getMemories(),
  ])
  const poems = [
    ...poetry.docs.filter((poem) => poem.homepage_featured),
    ...poetry.docs.filter((poem) => !poem.homepage_featured),
  ].slice(0, 3)
  const order = settings?.featured_memory_ids ?? []
  const rank = (id: string) => (order.includes(id) ? order.indexOf(id) : Infinity)
  const memories = [...all.docs]
    .sort(
      (a, b) =>
        Number(b.is_featured) - Number(a.is_featured) ||
        rank(a.id) - rank(b.id) ||
        (b.created_at || '').localeCompare(a.created_at || ''),
    )
    .slice(0, 3)
  return (
    <>
      <StructuredData scripts={getHomepageStructuredData()} />
      <HomeHero profile={profile} />
      {!!poems.length && (
        <section className="folio selection">
          <div className="folio-title">
            <h2>Selected poetry</h2>
            <Link className="under" href="/poetry">
              All poetry
            </Link>
          </div>
          <ReadingList items={poems} />
        </section>
      )}
      {!!memories.length && (
        <section className="folio">
          <div className="folio-title">
            <h2>Memories</h2>
            <Link className="under" href="/memories">
              All memories
            </Link>
          </div>
          <div className="prints">
            {memories.map((p) => (
              <Link key={p.id} prefetch={true} href="/memories">
                <figure>
                  <SmartImage
                    src={p.image}
                    width={500}
                    height={500}
                    alt={p.description || p.location || 'Photograph'}
                  />
                  <figcaption>{[p.description, p.location].filter(Boolean).join(' · ')}</figcaption>
                </figure>
              </Link>
            ))}
          </div>
        </section>
      )}
      {!!notes.docs.length && (
        <section className="folio">
          <div className="folio-title">
            <h2>Notebook</h2>
            <Link className="under" href="/notebook">
              All entries
            </Link>
          </div>
          <ReadingList items={notes.docs.slice(0, 3)} />
        </section>
      )}
    </>
  )
}
