import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function JourneyPoetryInterlude() {
  return (
    <Section spacing="compact" className="bg-background-dark text-dark-foreground" dataCursorTheme="dark">
      <Container width="reading">
        <div className="flex flex-col items-center text-center">
          <Eyebrow className="text-dark-muted">Words Along the Way</Eyebrow>
          <blockquote className="mt-6 max-w-lg font-display text-2xl leading-poetry tracking-tight sm:text-3xl italic">
            A selected line from my poetry will appear here.
          </blockquote>
          <p className="mt-6 text-sm text-dark-muted">
            Poem fragment — location placeholder
          </p>
        </div>
      </Container>
    </Section>
  )
}


