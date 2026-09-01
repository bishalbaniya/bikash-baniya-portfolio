import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function GrowingYears() {
  return (
    <Section spacing="large" className="bg-background-elevated">
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="aspect-[4/5] w-full max-h-[60vh] rounded-sm border border-border bg-background md:max-h-none">
              <span className="flex h-full items-center justify-center text-sm text-foreground-muted">
                +2 photograph
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 lg:py-8">
            <Eyebrow className="text-accent">Chapter 03</Eyebrow>
            <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
              Growing Years
            </h2>
            <p className="mt-2 text-sm text-accent">+2</p>
            <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
              The classrooms changed. The habit of learning stayed.
            </p>
            <div className="mt-8 space-y-2 text-sm text-foreground-muted">
              <p>+2 institution details will be added later.</p>
              <p>Strong academic performance throughout +2.</p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
