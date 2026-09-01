import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function PoetryIntro() {
  return (
    <Section spacing="chapter" className="bg-background">
      <Container width="narrow">
        <div className="text-center">
          <Eyebrow>Poetry</Eyebrow>
          <h1 className="mt-6 font-display text-4xl leading-display tracking-tight sm:text-5xl lg:text-6xl">
            Words written along the way.
          </h1>
          <p className="mt-8 text-base leading-body text-foreground-muted sm:text-lg">
            Some stayed with the place where they were written. Others travelled farther.
          </p>
        </div>
      </Container>
    </Section>
  )
}
