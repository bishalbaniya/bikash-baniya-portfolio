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

  const metadataBase = process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || ''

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
    title,
    ...(normalizedDescription ? { description: normalizedDescription } : {}),
    ...(ogImage ? { images: [ogImage] } : {}),
    type,
    locale,
    ...(url ? { url: `${siteUrl}${url}` } : {}),
    ...(publishedTime ? { publishedTime } : {}),
    ...(modifiedTime ? { modifiedTime } : {}),
    ...(authorName ? { authors: [authorName] } : {}),
  }

  return {
    title: options.absoluteTitle ? { absolute: title.trim() } : title.trim(),
    description: normalizedDescription,
    ...(metadataBase
      ? {
          metadataBase,
          alternates: {
            canonical: url,
          },
        }
      : {}),
    openGraph,
    ...(twitterImage || twitterHandle
      ? {
          twitter: {
            card: 'summary_large_image',
            title,
            ...(normalizedDescription ? { description: normalizedDescription } : {}),
            ...(twitterImage ? { images: [twitterImage] } : {}),
            ...(twitterHandle ? { creator: `@${twitterHandle}` } : {}),
          },
        }
      : {}),
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}

export function getSiteUrl(): string | undefined {
  return process.env.NEXT_PUBLIC_SITE_URL || undefined
}
