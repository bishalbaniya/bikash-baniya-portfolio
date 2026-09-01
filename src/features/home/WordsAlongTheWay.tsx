import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Reveal } from '@/components/motion/Reveal'
import { CMSRichText } from '@/components/cms/CMSRichText'
import type { HomePoemModel } from './home-types'

type WordsAlongTheWayProps = {
  poem?: HomePoemModel
}

export function WordsAlongTheWay({ poem }: WordsAlongTheWayProps) {
  if (!poem) return null

  return (
    <Section spacing="chapter" className="bg-background">
      <Container width="reading">
        <Reveal>
          <article>
            <header className="text-center">
              <p className="font-body text-eyebrow font-semibold uppercase tracking-wider text-accent">
                Words along the way
              </p>

              <h2 className="mt-4 font-display text-heading font-medium">
                {poem.title}
              </h2>

              {poem.language && (
                <p className="mt-4 text-caption text-foreground-muted">
                  {poem.language === 'ne' ? 'Nepali' : poem.language === 'en' ? 'English' : poem.language}
                </p>
              )}
            </header>

            <div className="mt-10 border-y border-border py-10 sm:py-12">
              {poem.excerpt ? (
                <blockquote className="font-display text-heading font-medium leading-poetry text-foreground">
                  &ldquo;{poem.excerpt}&rdquo;
                </blockquote>
              ) : poem.body ? (
                <CMSRichText data={poem.body} variant="poem" />
              ) : null}
            </div>

            <div className="mt-8 text-center">
              <TextLink href={`/poetry/${poem.slug}`}>Read the poem</TextLink>
            </div>
          </article>
        </Reveal>
      </Container>
    </Section>
  )
}
