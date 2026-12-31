import { getSiteProfile, getSiteSettings } from '@/lib/cms-queries'
import { getMediaUrl } from '@/lib/media'

import { getSiteUrl, homeDescription } from '@/lib/seo'

function poet() {
  return {
    '@type': 'Person',
    '@id': `${getSiteUrl()}/#poet`,
    name: 'Bikash Baniya',
    jobTitle: 'Poet',
    url: `${getSiteUrl()}/about`,
  }
}

function buildArticleSchema(
  title: string,
  description: string | null | undefined,
  url: string,
  image?: string | null,
  datePublished?: string | null,
  dateModified?: string | null,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    ...(description ? { description } : {}),
    url,
    ...(image ? { image } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    author: poet(),
  }
}

function buildImageGallerySchema(
  name: string,
  url: string,
  images: { url: string; caption?: string | null }[],
) {
  const cleanImages = images.map((img) => ({
    '@type': 'ImageObject' as const,
    contentUrl: img.url,
    ...(img.caption ? { caption: img.caption } : {}),
  }))

  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name,
    url,
    hasPart: cleanImages,
  }
}

export function getStructuredDataScript(json: object): string {
  return JSON.stringify(json)
}

export async function getHomepageStructuredData(): Promise<string[]> {
  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()])
  const url = `${getSiteUrl()}/`
  const image = profile?.heroPortrait && getMediaUrl(profile.heroPortrait)
  const sameAs = profile?.socialLinks?.map((link) => link.url).filter((url) => /^https?:\/\//i.test(url))
  return [getStructuredDataScript({
    '@context': 'https://schema.org',
    '@graph': [
      { ...poet(), image: image || undefined, sameAs: sameAs?.length ? sameAs : undefined },
      {
        '@type': 'WebSite',
        '@id': `${url}#website`,
        name: 'Bikash Baniya',
        url,
        author: { '@id': poet()['@id'] },
        description: homeDescription(settings?.seoDefaults?.metaDescription || settings?.siteDescription),
        inLanguage: ['ne', 'en'],
      },
    ],
  })]
}

export async function getPoemStructuredData(
  title: string,
  slug: string,
  language: string,
  body: string,
  writtenAt?: string | null,
): Promise<string[]> {
  return [getStructuredDataScript({
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    genre: 'Poetry',
    name: title,
    url: `${getSiteUrl()}/poetry/${encodeURIComponent(slug)}`,
    inLanguage: language === 'mixed' ? undefined : language,
    text: body,
    dateCreated: writtenAt || undefined,
    author: poet(),
  })]
}

export async function getNotebookStructuredData(
  title: string | null | undefined,
  slug: string,
  content: string,
  entryDate?: string | null,
): Promise<string[]> {
  const baseUrl = getSiteUrl()
  const url = `${baseUrl}/notebook/${encodeURIComponent(slug)}`

  return [
    getStructuredDataScript(
      buildArticleSchema(
        title || 'Notebook Entry',
        content,
        url,
        null,
        entryDate || undefined,
        entryDate || undefined,
      ),
    ),
  ]
}

export async function getGalleryStructuredData(
  name: string,
  url: string,
  items: { url: string; caption?: string | null }[],
): Promise<string[]> {
  const baseUrl = getSiteUrl()
  return [getStructuredDataScript(buildImageGallerySchema(name, `${baseUrl}${url}`, items))]
}

export async function getPoetryPageStructuredData(
  poems: { title: string; slug: string; excerpt?: string }[],
): Promise<string[]> {
  const baseUrl = getSiteUrl()

  return [
    getStructuredDataScript({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Poetry by Bikash Baniya',
      description: 'Poems and ghazals by Bikash Baniya.',
      url: `${baseUrl}/poetry`,
      hasPart: poems.map((poem) => ({
        '@type': 'CreativeWork',
        name: poem.title,
        url: `${baseUrl}/poetry/${encodeURIComponent(poem.slug)}`,
        description: poem.excerpt || undefined,
        creator: poet(),
      })),
    }),
  ]
}

export async function getNotebookPageStructuredData(
  entries: { title: string; slug: string; content: string; entryDate?: string }[],
): Promise<string[]> {
  const baseUrl = getSiteUrl()

  return [
    getStructuredDataScript({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Notebook by Bikash Baniya',
      description: 'Small thoughts and observations collected along the way.',
      url: `${baseUrl}/notebook`,
      hasPart: entries.map((entry) => ({
        '@type': 'Article',
        headline: entry.title || 'Notebook Entry',
        url: `${baseUrl}/notebook/${encodeURIComponent(entry.slug)}`,
        description: entry.content,
        datePublished: entry.entryDate || undefined,
        author: poet(),
      })),
    }),
  ]
}
