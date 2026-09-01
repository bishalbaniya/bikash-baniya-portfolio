import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function SeeMilestone() {
  return (
    <Section spacing="large" className="bg-background">
      <Container width="narrow">
        <div className="py-16 md:py-24">
          <Eyebrow className="text-accent">SEE</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
            A milestone, not the destination.
          </h2>
          <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
            The result reflected years of consistent effort, but the journey was already moving forward.
          </p>
          <div className="mt-10 rounded-sm border border-border bg-background-elevated p-8 text-center">
            <p className="text-sm text-foreground-muted">SEE result placeholder</p>
            <p className="mt-2 text-xs text-accent">
              Result details to be added.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
