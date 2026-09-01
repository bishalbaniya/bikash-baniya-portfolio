import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow } from '@/components/typography/Eyebrow'
import type { Poems } from '@/lib/cms-types'

type PoetryPreviewProps = {
  poems?: Poems[]
}

export function PoetryPreview({ poems }: PoetryPreviewProps) {
  const items = poems?.filter((poem) => poem.title?.trim() || poem.excerpt?.trim()) || []

  if (!items.length) return null

  return (
    <Section spacing="large" className="bg-background">
      <Container width="wide">
        <Eyebrow>Poetry</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
            Selected words from different chapters.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {items.map((poem, index) => (
              <div key={index} className="flex flex-col">
                <div className="flex items-center gap-3 text-xs text-foreground-muted uppercase tracking-wider">
                  <span>{poem.poemType === 'ghazal' ? 'Ghazal' : 'Poem'}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl">{poem.title}</h3>
                {poem.excerpt && (
                  <p className="mt-3 text-sm leading-body text-foreground-muted">
                    {poem.excerpt}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12">
            <TextLink href="/poetry">View all poetry</TextLink>
          </div>
        </Container>
    </Section>
  )
}
