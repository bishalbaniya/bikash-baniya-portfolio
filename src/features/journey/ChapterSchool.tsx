import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function ChapterSchool() {
  return (
    <Section spacing="large" className="bg-background-elevated">
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:py-8">
            <Eyebrow>Chapter 02</Eyebrow>
            <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
              School Years
            </h2>
            <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
              School became one of the earliest places where discipline, curiosity, and academic strength began to take shape.
            </p>
            <div className="mt-8 space-y-2 text-sm text-accent">
              <p>Rastriya Rotary School</p>
              <p>Manahari-7, Makawanpur</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="aspect-[16/9] w-full max-h-[50vh] rounded-sm border border-border bg-background md:max-h-none">
              <span className="flex h-full items-center justify-center text-sm text-foreground-muted">
                School photograph
              </span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
