import { getSiteProfile, getSiteSettings } from '@/lib/cms-queries'
import { getMediaUrl } from '@/lib/media'

function buildPersonSchema(name: string, image?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    ...(image ? { image } : {}),
    url: process.env.NEXT_PUBLIC_SITE_URL || '',
    sameAs: [],
  }
}

function buildWebsiteSchema(title: string, url: string, description?: string) {
  const site: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: title,
    url,
  }
  if (description) {
    site.description = description
  }
  return site
}

function buildArticleSchema(
  title: string,
  description: string | null | undefined,
  url: string,
  image?: string | null,
  datePublished?: string | null,
  dateModified?: string | null,
  authorName?: string,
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
    author: authorName
      ? { '@type': 'Person', name: authorName }
      : { '@type': 'Person', name: 'Bikash Baniya' },
  }
}

function buildCreativeWorkSchema(
  name: string,
  url: string,
  text?: string | null,
  dateCreated?: string | null,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name,
    url,
    ...(text ? { text } : {}),
    ...(dateCreated ? { dateCreated } : {}),
    creator: { '@type': 'Person', name: 'Bikash Baniya' },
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
  return `<script type="application/ld+json">${JSON.stringify(json)}</script>`
}

export async function getHomepageStructuredData(): Promise<string[]> {
  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()])
  const name = profile?.fullName || settings?.siteName || 'Bikash Baniya'
  const description = settings?.seoDefaults?.metaDescription
  const heroImageUrl = profile?.heroPortrait ? getMediaUrl(profile.heroPortrait) : undefined
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || ''

  const scripts: string[] = []

  scripts.push(
    getStructuredDataScript(
      buildPersonSchema(name, heroImageUrl || undefined),
    ),
  )

  scripts.push(
    getStructuredDataScript(
      buildWebsiteSchema(name, baseUrl, description || undefined),
    ),
  )

  return scripts
}

export async function getPoemStructuredData(
  title: string,
  slug: string,
  excerpt: string | null | undefined,
  body: unknown,
  writtenAt?: string | null,
): Promise<string[]> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || ''
  const url = `${baseUrl}/poetry/${slug}`

  let bodyText = ''
  if (typeof body === 'string') {
    bodyText = body
  } else if (body && typeof body === 'object') {
    const root = (body as { root?: { children?: Array<{ text?: string }> } }).root
    if (root?.children) {
      bodyText = root.children
        .map((child) => child.text || '')
        .filter(Boolean)
        .join('\n')
    }
  }

  return [
    getStructuredDataScript(
      buildCreativeWorkSchema(title, url, bodyText, writtenAt || undefined),
    ),
  ]
}

export async function getNotebookStructuredData(
  title: string | null | undefined,
  slug: string,
  content: string,
  entryDate?: string | null,
): Promise<string[]> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || ''
  const url = `${baseUrl}/notebook/${slug}`

  return [
    getStructuredDataScript(
      buildArticleSchema(
        title || 'Notebook Entry',
        content,
        url,
        null,
        entryDate || undefined,
        entryDate || undefined,
        'Bikash Baniya',
      ),
    ),
  ]
}

export async function getGalleryStructuredData(
  name: string,
  url: string,
  items: { url: string; caption?: string | null }[],
): Promise<string[]> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || ''
  return [
    getStructuredDataScript(
      buildImageGallerySchema(name, `${baseUrl}${url}`, items),
    ),
  ]
}

export async function getJourneyStructuredData(
  entries: { title: string; slug: string; summary?: string }[],
): Promise<string[]> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || ''

  return [
    getStructuredDataScript({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Journey Chapters',
      description: 'The personal journey of Bikash Baniya from Manahari through school, study, poetry and the chapters still unfolding.',
      url: `${baseUrl}/journey`,
      numberOfItems: entries.length,
      itemListElement: entries.map((entry, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${baseUrl}/journey#${entry.slug}`,
        name: entry.title,
        description: entry.summary || undefined,
      })),
    }),
  ]
}

export async function getPoetryPageStructuredData(
  poems: { title: string; slug: string; excerpt?: string }[],
): Promise<string[]> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || ''

  return [
    getStructuredDataScript({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Poetry by Bikash Baniya',
      description: 'Poems and ghazals written across different chapters of my journey.',
      url: `${baseUrl}/poetry`,
      hasPart: poems.map((poem) => ({
        '@type': 'CreativeWork',
        name: poem.title,
        url: `${baseUrl}/poetry/${poem.slug}`,
        description: poem.excerpt || undefined,
        creator: { '@type': 'Person', name: 'Bikash Baniya' },
      })),
    }),
  ]
}

export async function getNotebookPageStructuredData(
  entries: { title: string; slug: string; content: string; entryDate?: string }[],
): Promise<string[]> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || ''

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
        url: `${baseUrl}/notebook/${entry.slug}`,
        description: entry.content,
        datePublished: entry.entryDate || undefined,
        author: { '@type': 'Person', name: 'Bikash Baniya' },
      })),
    }),
  ]
}
