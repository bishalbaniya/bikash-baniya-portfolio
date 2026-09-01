import { HomeHero } from '@/features/home/HomeHero'
import { OriginStory } from '@/features/home/OriginStory'
import { JourneyStory } from '@/features/home/JourneyStory'
import { WordsAlongTheWay } from '@/features/home/WordsAlongTheWay'
import { LifeFragments } from '@/features/home/LifeFragments'
import { PresentChapter } from '@/features/home/PresentChapter'
import type {
  HomeHeroModel,
  HomeOriginModel,
  HomeJourneyMilestone,
  HomePoemModel,
  HomeFragmentModel,
  HomePresentModel,
  HomeImage,
} from '@/features/home/home-types'
import type { JourneyEntries } from '@/lib/cms-types'
import { getSiteProfile, getJourneyEntries, getPoems, getGalleryItems, getSiteSettings } from '@/lib/cms-queries'
import { getMediaUrl, getMediaAlt, type MediaLike } from '@/lib/media'
import { buildMetadata } from '@/lib/seo'
import { getHomepageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'
import type { Metadata } from 'next'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()])
  const heroImage = profile?.heroPortrait
    ? getMediaUrl(profile.heroPortrait)
    : undefined

  const description = profile?.shortIntroduction || settings?.seoDefaults?.metaDescription

  return buildMetadata({
    title: `${profile?.fullName || 'Bikash Baniya'} — Personal Journey, Poetry & Photography`,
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
    authorName: profile?.fullName || 'Bikash Baniya',
    twitterHandle: 'bikashbaniya',
  })
}

function toHomeImage(
  media: MediaLike,
  fallbackAlt: string,
): HomeImage | undefined {
  const src = getMediaUrl(media)
  if (!src) return undefined

  return {
    src,
    alt: getMediaAlt(media, fallbackAlt),
  }
}

function takeDistinctImage(
  image: HomeImage | undefined,
  used: Set<string>,
): HomeImage | undefined {
  if (!image) return undefined
  if (used.has(image.src)) return undefined

  used.add(image.src)
  return image
}

function takeEvenlyDistributed<T>(
  items: T[],
  count: number,
): T[] {
  if (count <= 0) return []
  if (items.length <= count) return [...items]
  if (count === 1) {
    return [items[Math.floor(items.length / 2)]]
  }

  const result: T[] = []

  for (let index = 0; index < count; index += 1) {
    const position = Math.round(
      (index * (items.length - 1)) / (count - 1),
    )

    const item = items[position]

    if (item && !result.includes(item)) {
      result.push(item)
    }
  }

  return result
}

function selectJourneyMilestones(
  entries: JourneyEntries[],
): JourneyEntries[] {
  const sorted = [...entries].sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0),
  )

  if (sorted.length <= 6) {
    return sorted
  }

  const required = new Map<string, JourneyEntries>()

  const originEntry = sorted.find(
    (entry) => entry.chapter === 'manahari',
  )
  if (originEntry) {
    required.set(String(originEntry.id), originEntry)
  }

  const leavingHomeEntry = sorted.find(
    (entry) => entry.chapter === 'leaving-home',
  )
  if (leavingHomeEntry) {
    required.set(String(leavingHomeEntry.id), leavingHomeEntry)
  }

  const presentEntry =
    sorted.find((entry) => entry.chapter === 'south-korea') ??
    sorted.find((entry) => entry.chapter === 'still-writing')
  if (presentEntry) {
    required.set(String(presentEntry.id), presentEntry)
  }

  const candidates = sorted.filter(
    (entry) => !required.has(String(entry.id)),
  )

  const remainingSlots = 6 - required.size
  const distributed = takeEvenlyDistributed(candidates, remainingSlots)

  const combined = [...required.values(), ...distributed]

  return combined.sort(
    (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0),
  )
}

export default async function Home() {
  const [profile, journeyResult, poemsResult, galleryResult] = await Promise.all([
    getSiteProfile(),
    getJourneyEntries(),
    getPoems(),
    getGalleryItems(),
  ])

  const journeyEntries = journeyResult.docs
  const poems = poemsResult.docs
  const galleryItems = galleryResult.docs

  const usedImageUrls = new Set<string>()

  const heroImage = takeDistinctImage(
    toHomeImage(
      profile?.heroPortrait,
      profile?.fullName || 'Bikash Baniya',
    ),
    usedImageUrls,
  )

  const heroData: HomeHeroModel = {
    name: profile?.fullName || 'Bikash Baniya',
    eyebrow: 'A personal story',
    introduction: profile?.shortIntroduction || undefined,
    image: heroImage,
  }

  const originEntry =
    journeyEntries.find((entry) => entry.chapter === 'manahari') ??
    journeyEntries[0]

  const originImage = takeDistinctImage(
    originEntry?.primaryImage
      ? toHomeImage(originEntry.primaryImage, originEntry.title)
      : undefined,
    usedImageUrls,
  )

  const originIntroduction = originEntry?.summary || undefined
  const originStory = originIntroduction ? undefined : originEntry?.story

  const originData: HomeOriginModel | undefined = originEntry
    ? {
        eyebrow: 'Origin',
        title: originEntry.title,
        introduction: originIntroduction,
        story: originStory,
        image: originImage,
        href: '/journey',
      }
    : undefined

  const selectedMilestones = selectJourneyMilestones(journeyEntries)

  const journeyMilestones: HomeJourneyMilestone[] = selectedMilestones.map(
    (entry) => {
      const milestoneImage = takeDistinctImage(
        entry.primaryImage
          ? toHomeImage(entry.primaryImage, entry.title)
          : undefined,
        usedImageUrls,
      )

      return {
        id: String(entry.id),
        chapter: entry.chapter,
        eyebrow: entry.yearLabel || entry.location || undefined,
        title: entry.title,
        location: entry.location || undefined,
        period: entry.yearLabel || undefined,
        summary: entry.summary || undefined,
        href: entry.slug ? `/journey#${entry.slug}` : '/journey',
        image: milestoneImage,
      }
    },
  )

  const featuredPoem: HomePoemModel | undefined = poems[0]
    ? {
        title: poems[0].title,
        slug: poems[0].slug,
        language: poems[0].language,
        excerpt: poems[0].excerpt || undefined,
        body: poems[0].body,
      }
    : undefined

  const presentEntry =
    journeyEntries.find((entry) => entry.chapter === 'south-korea') ??
    journeyEntries.find((entry) => entry.chapter === 'still-writing') ??
    journeyEntries.at(-1)

  const presentImageCandidate1 = presentEntry?.primaryImage
    ? toHomeImage(presentEntry.primaryImage, presentEntry.title)
    : undefined
  const presentImageCandidate2 = profile?.secondaryPortrait
    ? toHomeImage(profile.secondaryPortrait, profile.fullName || 'Bikash Baniya')
    : undefined

  const presentImage = takeDistinctImage(
    presentImageCandidate1 ?? presentImageCandidate2,
    usedImageUrls,
  )

  const presentIntroduction =
    presentEntry?.summary ||
    profile?.currentChapter?.description ||
    profile?.shortIntroduction ||
    undefined
  const presentStory = presentIntroduction ? undefined : presentEntry?.story

  const presentData: HomePresentModel = {
    eyebrow: 'Present',
    title: presentEntry?.title || profile?.currentChapter?.label || 'Now',
    introduction: presentIntroduction,
    story: presentStory,
    image: presentImage,
    journeyHref: '/journey',
    aboutHref: '/about',
  }

  const lifeFragments: HomeFragmentModel[] = galleryItems
    .map((item): HomeFragmentModel | null => {
      const src = getMediaUrl(item.image)
      if (!src) return null
      if (usedImageUrls.has(src)) return null

      usedImageUrls.add(src)

      return {
        id: String(item.id),
        src,
        alt: getMediaAlt(item.image) || item.title || item.category,
        title: item.title || undefined,
        caption: item.caption || undefined,
        category: item.category,
      }
    })
    .filter((fragment): fragment is HomeFragmentModel => fragment !== null)
    .slice(0, 6)

  return (
    <>
      <StructuredData scripts={getHomepageStructuredData()} />

      <HomeHero {...heroData} />

      {originData && <OriginStory {...originData} />}

      <JourneyStory milestones={journeyMilestones} />

      <WordsAlongTheWay poem={featuredPoem} />

      <LifeFragments fragments={lifeFragments} />

      <PresentChapter {...presentData} />
    </>
  )
}
