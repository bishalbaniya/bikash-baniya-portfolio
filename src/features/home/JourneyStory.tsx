import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Reveal } from '@/components/motion/Reveal'
import Image from 'next/image'
import type { HomeJourneyMilestone } from './home-types'

type JourneyStoryProps = {
  milestones: HomeJourneyMilestone[]
}

export function JourneyStory({ milestones }: JourneyStoryProps) {
  if (!milestones.length) return null

  return (
    <Section spacing="chapter" className="bg-background-cool">
      <Container width="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-body text-eyebrow font-semibold uppercase tracking-wider text-accent">
                Journey
              </p>
              <h2 className="mt-4 font-display text-display-section font-medium">
                The road so far
              </h2>
              <p className="mt-6 max-w-md text-lead text-foreground-muted">
                A story shaped by learning, change, and the places in between.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="relative border-l border-border">
              {milestones.map((milestone, index) => (
                <li
                  key={milestone.id}
                  className="relative pb-14 pl-8 last:pb-0 md:pl-12 md:pb-16"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-accent"
                  />

                  <Reveal delay={index * 80}>
                    <article>
                      <div className="flex items-baseline gap-3">
                        <span className="text-caption tabular-nums text-accent">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {(milestone.eyebrow || milestone.location) && (
                          <p className="text-caption font-medium text-foreground-muted">
                            {milestone.eyebrow || milestone.location}
                          </p>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-heading font-medium">
                        {milestone.title}
                      </h3>

                      {milestone.summary && (
                        <p className="mt-3 text-body-copy text-foreground-muted max-w-xl">
                          {milestone.summary}
                        </p>
                      )}

                      {milestone.image && (
                        <div className="mt-6">
                          <div className="relative aspect-[16/10] w-full max-w-2xl overflow-hidden rounded-[2px] border border-border bg-background">
                        <Image
                          src={milestone.image.src}
                          alt={milestone.image.alt}
                          fill
                          width={800}
                          height={500}
                          loading="lazy"
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 45vw"
                        />
                          </div>
                        </div>
                      )}

                      {milestone.href && (
                        <div className="mt-4">
                          <TextLink href={milestone.href}>Read this chapter</TextLink>
                        </div>
                      )}
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>

            <div className="mt-12">
              <TextLink href="/journey">Explore the full journey</TextLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
