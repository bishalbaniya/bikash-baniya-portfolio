import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import type { NotebookEntries } from '@/lib/cms-types'

type NotebookPreviewProps = {
  entries?: NotebookEntries[]
}

function isValidDate(value: string | number | undefined | null | ''): value is string | number {
  if (value === undefined || value === null || value === '') return false
  const date = new Date(value)
  return !Number.isNaN(date.getTime())
}

function formatDate(value: string | number | undefined): string {
  if (!isValidDate(value)) return ''
  return new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export function NotebookPreview({ entries }: NotebookPreviewProps) {
  const items = entries?.filter((entry) => entry.content?.trim()) || []

  if (!items.length) return null

  return (
    <Section spacing="default" className="bg-background">
      <Container width="narrow">
        <Eyebrow>Notebook</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
            Small observations from wherever life happens to be.
          </h2>

          <div className="mt-12 space-y-8">
            {items.map((entry, index) => (
              <div key={entry.id || index} className="border-t border-border pt-6 first:border-t-0 first:pt-0">
                <div className="flex items-center gap-3 text-xs text-accent-secondary">
                  {isValidDate(entry.entryDate) && <span>{formatDate(entry.entryDate)}</span>}
                  {entry.location && isValidDate(entry.entryDate) && <span className="text-border">·</span>}
                  {entry.location && <span>{entry.location}</span>}
                </div>
                <p className="mt-3 text-base leading-body">
                  {entry.content}
                </p>
              </div>
            ))}
          </div>
        </Container>
    </Section>
  )
}
