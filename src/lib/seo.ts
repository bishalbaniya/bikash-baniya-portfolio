import type { Metadata } from 'next'

type SeoImage = {
  url: string
  width?: number
  height?: number
}

type SeoOptions = {
  title: string
  absoluteTitle?: boolean
  description?: string | null | undefined
  image?: SeoImage
  url?: string
  locale?: string
  type?: 'website' | 'article'
  noindex?: boolean
  publishedTime?: string | null
  modifiedTime?: string | null
  authorName?: string
  twitterHandle?: string
}

export function buildMetadata(options: SeoOptions): Metadata {
  const {
    title,
    description,
    image,
    url,
    locale = 'en',
    type = 'website',
    noindex = false,
    publishedTime,
    modifiedTime,
    authorName,
    twitterHandle,
  } = options

  const metadataBase = new URL(getSiteUrl())
  const canonical = url ? new URL(url, metadataBase).href : undefined
  const socialTitle = options.absoluteTitle ? title : `${title} | Bikash Baniya`

  const ogImage = image
    ? {
        url: image.url,
        width: image.width,
        height: image.height,
      }
    : undefined

  const twitterImage = image
    ? {
        url: image.url,
        width: image.width,
        height: image.height,
      }
    : undefined

  const normalizedDescription = description ?? undefined

  const openGraph: Metadata['openGraph'] = {
    title: socialTitle,
    siteName: 'Bikash Baniya',
    ...(normalizedDescription ? { description: normalizedDescription } : {}),
    ...(ogImage ? { images: [ogImage] } : {}),
    type,
    locale,
    url: canonical,
    ...(publishedTime ? { publishedTime } : {}),
    ...(modifiedTime ? { modifiedTime } : {}),
    ...(authorName ? { authors: [authorName] } : {}),
  }

  return {
    title: options.absoluteTitle ? { absolute: title.trim() } : title.trim(),
    description: normalizedDescription,
    metadataBase,
    alternates: canonical ? { canonical } : undefined,
    authors: [{ name: authorName || 'Bikash Baniya', url: '/about' }],
    openGraph,
    twitter: {
      card: twitterImage ? 'summary_large_image' : 'summary',
      title: socialTitle,
      description: normalizedDescription,
      images: twitterImage ? [twitterImage] : undefined,
      creator: twitterHandle ? `@${twitterHandle}` : undefined,
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}

export function getSiteUrl(): string {
  const productionOrigin = 'https://bikashbaniya.com.np'
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!configuredUrl) return productionOrigin

  try {
    const url = new URL(configuredUrl)
    // Local builds and Vercel previews should also point crawlers to the public domain.
    if (url.origin !== productionOrigin) return productionOrigin
    return url.origin
  } catch {
    return productionOrigin
  }
}

export function homeDescription(description?: string | null) {
  const custom = description?.trim()
  if (custom && custom !== 'Poetry, memories and notes by Bikash Baniya.') return custom
  return 'Bikash Baniya is a poet from Manahari, Nepal. Read his poems in Nepali and English, explore his notebook and browse photographs from his life.'
}
