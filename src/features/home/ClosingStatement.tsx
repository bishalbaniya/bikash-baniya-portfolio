import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'

export function ClosingStatement() {
  return (
    <Section spacing="chapter" className="bg-background-dark text-dark-foreground" dataCursorTheme="dark">
      <Container width="narrow">
        <div className="text-center">
          <p className="font-display text-3xl leading-display tracking-tight sm:text-4xl lg:text-5xl italic">
            The chapter is still unfolding.
          </p>
        </div>
      </Container>
    </Section>
  )
}
