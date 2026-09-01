import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow } from '@/components/typography/Eyebrow'
import Image from 'next/image'
import { getMediaUrl, getMediaAlt } from '@/lib/media'
import type { GalleryItems } from '@/lib/cms-types'

type FragmentsPreviewProps = {
  items?: GalleryItems[]
}

export function FragmentsPreview({ items }: FragmentsPreviewProps) {
  const fragments = items?.filter((item) => getMediaUrl(item.image)) || []

  if (!fragments.length) return null

  return (
    <Section spacing="large" className="bg-background-elevated">
      <Container width="wide">
        <Eyebrow>Fragments</Eyebrow>
        <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
          Places, people, and ordinary days.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fragments.map((fragment) => {
            const src = getMediaUrl(fragment.image)
            if (!src) return null

            return (
              <div key={fragment.id} className="flex flex-col gap-3">
                <div className="relative w-full rounded-sm border border-border bg-background aspect-[4/3] overflow-hidden">
                  <Image
                    src={src}
                    alt={getMediaAlt(fragment.image) || fragment.title || fragment.category}
                    fill
                    width={800}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                {(fragment.title || fragment.location) && (
                  <div className="text-xs text-foreground-muted">
                    {fragment.title && <span>{fragment.title}</span>}
                    {fragment.title && fragment.location && <span className="text-border"> · </span>}
                    {fragment.location && <span>{fragment.location}</span>}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-12">
          <TextLink href="/gallery">View the gallery</TextLink>
        </div>
      </Container>
    </Section>
  )
}
