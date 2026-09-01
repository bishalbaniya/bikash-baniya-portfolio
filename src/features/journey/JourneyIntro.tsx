import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export function JourneyIntro() {
  return (
    <Section spacing="chapter" className="bg-background">
      <Container width="narrow">
        <ScrollReveal className="text-center">
          <Eyebrow className="text-accent">The Journey</Eyebrow>
          <h1 className="mt-6 font-display text-4xl leading-display tracking-tight sm:text-5xl lg:text-6xl">
            It started long before the distance.
          </h1>
          <p className="mt-8 text-base leading-body text-foreground-muted sm:text-lg">
            A story shaped by learning, change, and the places in between.
          </p>
          <p className="mt-6 text-sm text-accent">Manahari, Makawanpur, Nepal</p>
        </ScrollReveal>
      </Container>
    </Section>
  )
}
