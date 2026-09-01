import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function CurrentStudies() {
  return (
    <Section spacing="default" className="bg-background-elevated">
      <Container width="narrow">
        <div className="py-16 md:py-24">
          <Eyebrow className="text-accent">Current Studies</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
            Still learning.
          </h2>
          <div className="mt-8 space-y-2 text-sm text-foreground-muted">
            <p className="text-accent">University details will be added later.</p>
            <p>Current academic details will be added later.</p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
