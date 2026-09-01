import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { ScrollReveal } from '@/components/common/ScrollReveal'

export function GalleryIntro() {
  return (
    <Section spacing="none" className="bg-gallery-bg text-gallery-text pt-4 sm:pt-6 pb-0">
      <Container width="narrow">
        <ScrollReveal className="text-center space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-gallery-text font-normal tracking-tight">
            Memory Archive
          </h1>
          <p className="text-sm sm:text-base text-gallery-muted leading-relaxed font-sans max-w-lg mx-auto">
            Places, people, and ordinary days.
          </p>
        </ScrollReveal>
      </Container>
    </Section>
  )
}

