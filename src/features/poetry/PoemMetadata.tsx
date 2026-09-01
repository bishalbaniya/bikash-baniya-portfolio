import type { Poem } from './PoetryList'

const typeLabels: Record<string, string> = {
  poem: 'Poem',
  ghazal: 'Ghazal / गजल',
  other: 'Other',
}

const languageLabels: Record<string, string> = {
  ne: 'Nepali',
  en: 'English',
  mixed: 'Mixed',
}

type PoemMetadataProps = {
  poem: Poem
}

export function PoemMetadata({ poem }: PoemMetadataProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-foreground-muted uppercase tracking-wider">
      {typeLabels[poem.poemType] && <span>{typeLabels[poem.poemType]}</span>}
      {languageLabels[poem.language] && (
        <>
          <span className="text-border">·</span>
          <span>{languageLabels[poem.language]}</span>
        </>
      )}
      {poem.writtenLocation && (
        <>
          <span className="text-border">·</span>
          <span className="normal-case tracking-normal">{poem.writtenLocation}</span>
        </>
      )}
      {poem.writtenAt && (
        <>
          <span className="text-border">·</span>
          <span className="normal-case tracking-normal">{poem.writtenAt}</span>
        </>
      )}
    </div>
  )
}
