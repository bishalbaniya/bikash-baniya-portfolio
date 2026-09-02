import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { LifeMap } from '@/components/journey/LifeMap'

export function JourneyIntro() {
  return (
    <Section spacing="none" className="bg-journey-bg text-journey-text pt-6 sm:pt-8 pb-2">
      <Container width="wide" className="max-w-5xl">
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-16">
          <ScrollReveal className="space-y-2 flex-1">
            <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-accent font-sans">
              Journey
            </span>
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl text-journey-text font-normal tracking-tight italic">
              A path through places, memories, and moments that shaped me.
            </h1>
            <p className="text-sm text-journey-muted font-sans leading-relaxed max-w-lg pt-1 hidden lg:block">
              From the quiet roads of Manahari to the streets of a new country — each chapter is a page still being written.
            </p>
          </ScrollReveal>

          {/* Poetic Life Map — desktop right column */}
          <ScrollReveal delay={100} className="hidden lg:block pt-2 shrink-0">
            <LifeMap />
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  )
}


