import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow } from '@/components/typography/Eyebrow'
import type { JourneyEntries } from '@/lib/cms-types'

type JourneyPreviewProps = {
  entries?: JourneyEntries[]
}

export function JourneyPreview({ entries }: JourneyPreviewProps) {
  const stages = entries?.length
    ? entries.map((entry) => ({
        label: entry.title,
        detail: entry.institution || entry.summary || '',
      }))
    : []

  if (!stages.length) return null

  return (
    <Section spacing="large" className="bg-background-elevated">
      <Container width="narrow">
        <Eyebrow>Academic Journey</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-display tracking-tight sm:text-4xl">
            The path so far.
          </h2>
          <p className="mt-6 text-base leading-body text-foreground-muted sm:text-lg">
            A story shaped by learning, change, and the places in between.
          </p>

          <div className="mt-12 space-y-0">
            {stages.map((stage, index) => (
              <div key={stage.label} className="flex gap-6 border-t border-border py-6 first:border-t-0">
                <span className="font-display text-2xl text-accent">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <p className="font-display text-xl">{stage.label}</p>
                  {stage.detail && (
                    <p className="mt-1 text-sm text-foreground-muted">{stage.detail}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <TextLink href="/journey">Explore the journey</TextLink>
          </div>
        </Container>
    </Section>
  )
}
