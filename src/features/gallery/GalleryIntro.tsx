import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export function GalleryIntro() {
  return (
    <Section spacing="chapter" className="bg-gallery-bg text-gallery-text pt-6 sm:pt-10 pb-2">
      <Container width="narrow">
        <ScrollReveal className="text-center space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-gallery-text font-normal tracking-tight">
            Memory Archive
          </h1>
          <p className="text-base sm:text-lg text-gallery-muted leading-relaxed font-sans max-w-lg mx-auto">
            A collection of places, faces, and moments.
          </p>
        </ScrollReveal>
      </Container>
    </Section>
  )
}

