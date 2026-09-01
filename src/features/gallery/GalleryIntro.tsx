import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export function GalleryIntro() {
  return (
    <Section spacing="chapter" className="bg-background">
      <Container width="narrow">
        <ScrollReveal className="text-center">
          <Eyebrow>Fragments</Eyebrow>
          <h1 className="mt-6 font-display text-4xl leading-display tracking-tight sm:text-5xl lg:text-6xl">
            Places, people, and ordinary days.
          </h1>
          <p className="mt-8 text-base leading-body text-foreground-muted sm:text-lg">
            A small visual record of the places and moments that became part of the journey.
          </p>
        </ScrollReveal>
      </Container>
    </Section>
  )
}
