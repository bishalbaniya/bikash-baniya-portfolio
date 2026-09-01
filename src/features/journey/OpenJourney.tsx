import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'

export function OpenJourney() {
  return (
    <Section spacing="default" className="bg-background">
      <Container width="narrow">
        <div className="py-16 md:py-24 text-center">
          <div className="flex items-center justify-center gap-6 text-foreground-muted">
            <span className="font-display text-2xl">01</span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            <span className="font-display text-2xl">02</span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            <span className="font-display text-2xl">03</span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            <span className="font-display text-2xl">04</span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            <span className="font-display text-2xl">05</span>
            <span className="h-px w-8 bg-border" aria-hidden="true" />
            <span className="font-display text-2xl text-accent-warm open-journey-node">○</span>
          </div>
          <p className="mt-8 text-sm text-foreground-muted">Still going...</p>
        </div>
      </Container>
    </Section>
  )
}
