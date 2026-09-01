import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

export type HomeImage = {
  src: string
  alt: string
}

export type HomeHeroModel = {
  name: string
  eyebrow?: string
  introduction?: string
  image?: HomeImage
}

export type HomeOriginModel = {
  eyebrow: string
  title: string
  introduction?: string
  story?: SerializedEditorState | string | null
  image?: HomeImage
  href: string
}

export type HomeJourneyMilestone = {
  id: string
  chapter?: string
  eyebrow?: string
  title: string
  location?: string
  period?: string
  summary?: string
  href?: string
  image?: HomeImage
}

export type HomePoemModel = {
  title: string
  slug: string
  language?: string
  excerpt?: string
  body?: SerializedEditorState | string | null
}

export type HomeFragmentModel = {
  id: string
  src: string
  alt: string
  title?: string
  caption?: string
  category?: string
}

export type HomePresentModel = {
  eyebrow: string
  title: string
  introduction?: string
  story?: SerializedEditorState | string | null
  image?: HomeImage
  journeyHref: string
  aboutHref: string
}
