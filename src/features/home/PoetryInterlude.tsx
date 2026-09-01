import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'

type PoetryInterludeProps = {
  poem?: { title?: string | null; excerpt?: string | null } | null
}

export function PoetryInterlude({ poem }: PoetryInterludeProps) {
  if (!poem?.excerpt && !poem?.title) return null

  return (
    <Section spacing="compact" className="bg-background-elevated">
      <Container width="reading">
        <Eyebrow>A line from the notebook</Eyebrow>
          {poem.excerpt && (
            <blockquote className="mt-6 font-display text-2xl leading-poetry tracking-tight sm:text-3xl">
              {poem.excerpt}
            </blockquote>
          )}
          {poem.title && (
            <p className="mt-6 text-sm text-foreground-muted">{poem.title}</p>
          )}
        </Container>
    </Section>
  )
}
