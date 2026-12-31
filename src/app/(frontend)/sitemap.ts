import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/seo'
import { getPoems, getNotebookEntries } from '@/lib/cms-queries'

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl()
  const [poems, entries] = await Promise.all([getPoems(), getNotebookEntries()])
  const routes = ['/', '/poetry', '/memories', '/notebook', '/about']
  return [
    ...routes.map((path) => ({ url: base + path })),
    ...poems.docs.map(({ slug, updatedAt }) => ({
      url: `${base}/poetry/${encodeURIComponent(slug)}`,
      lastModified: updatedAt || undefined,
    })),
    ...entries.docs.map(({ slug, updatedAt }) => ({
      url: `${base}/notebook/${encodeURIComponent(slug)}`,
      lastModified: updatedAt || undefined,
    })),
  ]
}
