import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function LeavingHomeChapter() {
  return (
    <Section spacing="large" className="bg-background-cool">
      <Container width="narrow">
        <div className="py-16 md:py-24">
          <Eyebrow className="text-accent">Chapter 04</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
            A little farther from home.
          </h2>
          <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
            The journey moved farther from home, but it did not leave its beginnings behind.
          </p>
        </div>
      </Container>
    </Section>
  )
}
