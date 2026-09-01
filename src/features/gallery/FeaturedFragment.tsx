import type { GalleryItem } from './GalleryItem'
import Image from 'next/image'

type FeaturedFragmentProps = {
  item: GalleryItem
  onOpen?: () => void
}

export function FeaturedFragment({ item, onOpen }: FeaturedFragmentProps) {
  const dimensions =
    item.aspect === 'portrait'
      ? { width: 800, height: 1000 }
      : item.aspect === 'wide'
        ? { width: 800, height: 450 }
        : { width: 800, height: 600 }

  return (
    <div className="mb-16">
      <a
        href={`#fragment-${item.id}`}
        className="group block"
        onClick={(event) => {
          event.preventDefault()
          onOpen?.()
        }}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div
              className={`gallery-item-media relative w-full overflow-hidden rounded-sm border border-border bg-background-elevated ${
                item.aspect === 'portrait'
                  ? 'aspect-[4/5]'
                  : item.aspect === 'wide'
                    ? 'aspect-[16/9]'
                    : 'aspect-[4/3]'
              }`}
            >
              {item.src ? (
                <Image
                  src={item.src}
                  alt={item.alt || item.title || item.category}
                  fill
                  width={dimensions.width}
                  height={dimensions.height}
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              ) : (
                <span className="flex h-full items-center justify-center px-4 text-center text-sm text-foreground-muted">
                  {item.title || item.category}
                </span>
              )}
            </div>
          </div>
          <div className="lg:col-span-4 lg:py-8">
            <div className="flex flex-col gap-2 text-sm text-foreground-muted">
              {item.location && <span>{item.location}</span>}
              {item.capturedAt && <span>{item.capturedAt}</span>}
            </div>
          </div>
        </div>
      </a>
    </div>
  )
}