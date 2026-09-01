import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function ChapterManahari() {
  return (
    <Section spacing="chapter" className="bg-background">
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="aspect-[4/5] w-full max-h-[60vh] rounded-sm border border-border bg-background-elevated md:max-h-none">
              <span className="flex h-full items-center justify-center text-sm text-foreground-muted">
                Manahari photograph
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 lg:py-8">
            <Eyebrow className="text-accent-secondary">Chapter 01</Eyebrow>
            <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
              Manahari
            </h2>
            <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
              Where the story first took shape.
            </p>
            <p className="mt-8 text-sm text-accent-secondary">
              Manahari, Makawanpur, Nepal
            </p>
            <p className="mt-4 text-sm text-foreground-muted">
              Journey story will be added from CMS.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  )
}
