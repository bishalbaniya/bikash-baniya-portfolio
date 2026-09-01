import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export function JourneyIntro() {
  return (
    <Section spacing="chapter" className="bg-journey-bg text-journey-text pt-10 sm:pt-14 pb-4 md:pb-6">
      <Container width="wide" className="max-w-5xl">
        <ScrollReveal className="space-y-2">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-journey-text font-normal tracking-tight">
            Journey
          </h1>
        </ScrollReveal>
      </Container>
    </Section>
  )
}

