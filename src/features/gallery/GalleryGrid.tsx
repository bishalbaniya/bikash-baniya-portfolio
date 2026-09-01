'use client'

import type { GalleryItem } from './GalleryItem'
import { FeaturedFragment } from './FeaturedFragment'
import { GalleryEmptyState } from './GalleryEmptyState'
import { Reveal } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import Image from 'next/image'

type GalleryGridProps = {
  items: GalleryItem[]
}

const gridPatterns = [
  'lg:col-span-8',
  'lg:col-span-4',
  'lg:col-span-6',
  'lg:col-span-5',
  'lg:col-span-3',
  'lg:col-span-7',
]

function openViewer(index: number) {
  window.dispatchEvent(
    new CustomEvent('open-gallery-viewer', {
      detail: { index },
    }),
  )
}

export function GalleryGrid({ items }: GalleryGridProps) {
  if (!items.length) {
    return <GalleryEmptyState />
  }

  const featured = items.find((item) => item.featured)
  const rest = items.filter((item) => !item.featured)

  return (
    <Section spacing="large" className="bg-background">
      <Container width="wide">
        {featured && (
          <FeaturedFragment
            item={featured}
            onOpen={() => openViewer(0)}
          />
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {rest.map((item, index) => {
            const pattern = gridPatterns[index % gridPatterns.length]
            const aspectClass =
              item.aspect === 'portrait'
                ? 'aspect-[3/4]'
                : item.aspect === 'landscape'
                  ? 'aspect-[4/3]'
                  : item.aspect === 'wide'
                    ? 'aspect-[16/9]'
                    : 'aspect-[2/3]'
            const dimensions =
              item.aspect === 'portrait'
                ? { width: 600, height: 800 }
                : item.aspect === 'landscape'
                  ? { width: 800, height: 600 }
                  : item.aspect === 'wide'
                    ? { width: 800, height: 450 }
                    : { width: 600, height: 900 }

            return (
              <Reveal
                key={item.id}
                delay={index * 60}
                className={pattern}
              >
                <a
                  href={`#fragment-${item.id}`}
                  className="group block"
                  onClick={(e) => {
                    e.preventDefault()
                    openViewer(index + (featured ? 1 : 0))
                  }}
                >
                  <div className={`gallery-item-media relative w-full overflow-hidden rounded-sm border border-border bg-background-elevated ${aspectClass}`}>
                    {item.src ? (
                      <Image
                        src={item.src}
                        alt={item.alt || item.title || item.category}
                        fill
                        width={dimensions.width}
                        height={dimensions.height}
                        loading="lazy"
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center px-4 text-center text-xs text-foreground-muted">
                        {item.title || item.category}
                      </span>
                    )}
                  </div>
                  {(item.caption || item.location) && (
                    <div className="mt-3">
                      {item.caption && <p className="text-sm text-foreground">{item.caption}</p>}
                      {item.location && <p className="mt-1 text-xs text-foreground-muted">{item.location}</p>}
                    </div>
                  )}
                </a>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
