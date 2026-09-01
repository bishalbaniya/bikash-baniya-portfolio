import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function KoreaChapter() {
  return (
    <Section spacing="chapter" className="bg-background-cool">
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 lg:py-8">
            <Eyebrow className="text-accent">Chapter 05</Eyebrow>
            <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl lg:text-5xl">
              South Korea
            </h2>
            <p className="mt-6 font-display text-xl italic text-foreground-muted">
              The current chapter.
            </p>
            <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
              My undergraduate studies continue in South Korea, adding another place, another set of experiences, and another chapter to the journey.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] w-full max-h-[60vh] rounded-sm border border-border bg-background md:max-h-none">
              <span className="flex h-full items-center justify-center text-sm text-foreground-muted">
                Campus / daily life photograph
              </span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
