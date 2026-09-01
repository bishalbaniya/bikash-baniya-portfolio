import type { GalleryItem } from './GalleryItem'

type GalleryMetadataProps = {
  item: GalleryItem
}

export function GalleryMetadata({ item }: GalleryMetadataProps) {
  return (
    <div className="mt-4 space-y-2">
      <div className="flex flex-wrap items-center gap-3 text-xs text-foreground-muted uppercase tracking-wider">
        <span>{item.category}</span>
        {item.location && (
          <>
            <span className="text-border">·</span>
            <span className="normal-case tracking-normal">{item.location}</span>
          </>
        )}
        {item.capturedAt && (
          <>
            <span className="text-border">·</span>
            <span className="normal-case tracking-normal">{item.capturedAt}</span>
          </>
        )}
      </div>
      {item.caption && <p className="text-sm text-foreground">{item.caption}</p>}
      {item.quoteOrThought && (
        <p className="font-display text-base italic text-foreground-muted">{item.quoteOrThought}</p>
      )}
    </div>
  )
}
