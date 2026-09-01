import { HomeHero } from '@/components/home/HomeHero'
import { JourneyPreview } from '@/components/home/JourneyPreview'
import { PoetryFragment } from '@/components/home/PoetryFragment'
import { MemoryPreview } from '@/components/home/MemoryPreview'
import { CurrentChapter } from '@/components/home/CurrentChapter'
import { ClosingThought } from '@/components/home/ClosingThought'
import { getProfile } from '@/lib/queries/profile'
import { getJourneyEntries } from '@/lib/queries/journey'
import { getFeaturedPoems, getPoems } from '@/lib/queries/poems'
import { getFeaturedMemories, getMemories } from '@/lib/queries/memories'
import { getSiteSettings } from '@/lib/queries/settings'
import { buildMetadata } from '@/lib/seo'
import { getHomepageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'
import type { Metadata } from 'next'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const [profile, settings] = await Promise.all([getProfile(), getSiteSettings()])
  const heroImage = profile?.profile_image || undefined
  const description = profile?.introduction || settings?.siteDescription || settings?.seoDefaults?.metaDescription || 'A living digital book about Bikash Baniya\'s journey, poems, and memories.'

  return buildMetadata({
    title: `${profile?.full_name || 'Bikash Baniya'} — A Living Digital Journey`,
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
  const [
    profile,
    journeyResult,
    featuredPoemsResult,
    allPoemsResult,
    featuredMemoriesResult,
    allMemoriesResult,
  ] = await Promise.all([
    getProfile(),
    getJourneyEntries(),
    getFeaturedPoems(),
    getPoems(),
    getFeaturedMemories(),
    getMemories(),
  ])

  const journeyEntries = journeyResult.docs
  const featuredPoem = featuredPoemsResult.docs[0] || allPoemsResult.docs[0] || null
  const memories = featuredMemoriesResult.docs.length > 0 ? featuredMemoriesResult.docs : allMemoriesResult.docs

  return (
    <>
      <StructuredData scripts={getHomepageStructuredData()} />

      {/* 1. Opening Scene */}
      <HomeHero
        fullName={profile?.full_name || 'Bikash Baniya'}
        location={profile?.location || 'South Korea'}
        profileImage={profile?.profile_image || '/images/profile-portrait.webp'}
        introduction={profile?.introduction || undefined}
      />

      {/* 2. Journey Milestones Preview */}
      <JourneyPreview entries={journeyEntries} />

      {/* 3. Poetry Fragment (Emotional Stanzas) */}
      <PoetryFragment poem={featuredPoem} />

      {/* 4. Archival Memory Fragments */}
      <MemoryPreview memories={memories} />

      {/* 5. Current Chapter (Diary Entry) */}
      <CurrentChapter
        label={profile?.current_chapter_label}
        description={profile?.current_chapter_description}
        location={profile?.location}
      />

      {/* 6. Closing Thought */}
      <ClosingThought />
    </>
  )
}
