import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export function JourneyIntro() {
  return (
    <Section spacing="chapter" className="bg-journey-bg text-journey-text border-b border-border-subtle">
      <Container width="narrow">
        <ScrollReveal className="text-center space-y-4">
          <Eyebrow className="text-journey-accent">Life Chapters</Eyebrow>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-journey-text font-normal tracking-tight">
            Chapters of learning, growth, and memory.
          </h1>
          <p className="text-base sm:text-lg text-journey-muted leading-relaxed font-sans max-w-lg mx-auto">
            From formative school years and early milestones to the pages still unfolding.
          </p>
        </ScrollReveal>
      </Container>
    </Section>
  )
}
