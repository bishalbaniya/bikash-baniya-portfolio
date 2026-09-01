import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export function GalleryIntro() {
  return (
    <Section spacing="chapter" className="bg-gallery-bg text-gallery-text border-b border-gallery-border">
      <Container width="narrow">
        <ScrollReveal className="text-center space-y-4">
          <Eyebrow className="text-gallery-accent">Photograph Archive</Eyebrow>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-gallery-text font-normal tracking-tight">
            Places, people, and ordinary days.
          </h1>
          <p className="text-base sm:text-lg text-gallery-muted leading-relaxed font-sans max-w-lg mx-auto">
            A preserved visual record of places and moments that became part of the journey.
          </p>
        </ScrollReveal>
      </Container>
    </Section>
  )
}
