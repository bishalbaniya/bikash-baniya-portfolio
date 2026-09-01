import { MetadataRoute } from 'next'
import { getJourneyEntries, getPoems, getNotebookEntries } from '@/lib/cms-queries'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/journey`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/poetry`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/memories`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/notebook`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]

  const [journey, poems, entry] = await Promise.all([
    getJourneyEntries(),
    getPoems(),
    getNotebookEntries(),
  ])

  const dynamicRoutes: MetadataRoute.Sitemap = []

  for (const journeyEntry of journey.docs) {
    dynamicRoutes.push({
      url: `${baseUrl}/journey#${journeyEntry.slug}`,
      lastModified: journeyEntry.updatedAt ? new Date(journeyEntry.updatedAt) : new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    })
  }

  for (const poem of poems.docs) {
    dynamicRoutes.push({
      url: `${baseUrl}/poetry/${poem.slug}`,
      lastModified: poem.updatedAt ? new Date(poem.updatedAt) : new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    })
  }

  for (const notebookEntry of entry.docs) {
    dynamicRoutes.push({
      url: `${baseUrl}/notebook/${notebookEntry.slug}`,
      lastModified: notebookEntry.updatedAt ? new Date(notebookEntry.updatedAt) : new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    })
  }

  return [...staticRoutes, ...dynamicRoutes]
}
