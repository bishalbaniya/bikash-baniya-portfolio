import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow } from '@/components/typography/Eyebrow'
import type { Poems } from '@/lib/cms-types'

type FeaturedPoetryProps = {
  poem?: Poems | null
}

export function FeaturedPoetry({ poem }: FeaturedPoetryProps) {
  if (!poem?.title && !poem?.excerpt) return null

  return (
    <Section spacing="large" className="bg-background-dark text-dark-foreground" dataCursorTheme="dark">
      <Container width="narrow">
        <Eyebrow className="text-dark-muted">Poetry</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
            Written along the way.
          </h2>
          <p className="mt-6 text-base leading-body text-dark-muted sm:text-lg">
            Selected words from different chapters.
          </p>

          <div className="mt-12 rounded-sm border border-dark-border bg-dark-background/50 p-8">
            <p className="font-display text-2xl leading-poetry sm:text-3xl">
              {poem.excerpt || poem.title}
            </p>
            {poem.title && poem.excerpt && (
              <p className="mt-6 text-sm text-dark-muted">{poem.title}</p>
            )}
          </div>

          <div className="mt-10">
            <TextLink href="/poetry" className="text-dark-foreground hover:text-accent-warm">
              Read the poem
            </TextLink>
          </div>
        </Container>
    </Section>
  )
}
