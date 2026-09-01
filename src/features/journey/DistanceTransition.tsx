import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'

export function DistanceTransition() {
  return (
    <Section spacing="default" className="bg-background">
      <Container width="narrow">
        <div className="flex flex-col items-center gap-6 py-16 md:py-24">
          <span className="text-sm text-accent">Manahari</span>
          <div className="h-12 w-px bg-border" aria-hidden="true" />
          <span className="text-sm text-accent">South Korea</span>
        </div>
        <p className="text-center font-display text-xl italic text-foreground-muted">
          Distance changed the landscape, not the beginning.
        </p>
      </Container>
    </Section>
  )
}
