import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function LeavingHome() {
  return (
    <Section spacing="default" className="bg-background-cool">
      <Container width="narrow">
        <div className="text-center">
          <Eyebrow className="text-accent">Transition</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
            A little farther from home.
          </h2>
          <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
            The journey moved farther from home, but it did not leave its beginnings behind.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 text-sm text-accent">
            <span>Manahari</span>
            <span className="text-border">↓</span>
            <span>South Korea</span>
          </div>
        </div>
      </Container>
    </Section>
  )
}
