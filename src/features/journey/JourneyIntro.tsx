import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export function JourneyIntro() {
  return (
    <Section spacing="chapter" className="bg-journey-bg text-journey-text pt-8 sm:pt-12 pb-2">
      <Container width="wide" className="max-w-5xl">
        <ScrollReveal className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl text-journey-text font-normal tracking-tight italic">
            A path through places, memories, and moments that shaped me.
          </h1>
        </ScrollReveal>
      </Container>
    </Section>
  )
}

