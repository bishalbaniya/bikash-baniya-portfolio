import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

export function GalleryEmptyState() {
  return (
    <Section spacing="large" className="bg-background">
      <Container width="narrow">
        <div className="text-center">
          <Eyebrow>Fragments</Eyebrow>
          <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
            Photographs will appear here.
          </p>
        </div>
      </Container>
    </Section>
  )
}
