import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Reveal } from '@/components/motion/Reveal'
import Image from 'next/image'
import type { HomeFragmentModel } from './home-types'

type LifeFragmentsProps = {
  fragments: HomeFragmentModel[]
}

const fragmentLayouts = [
  {
    className: 'col-span-2 lg:col-span-7',
    aspect: 'aspect-[4/3]',
    width: 800,
    height: 600,
  },
  {
    className:
      'col-span-1 lg:col-span-4 lg:col-start-9 lg:mt-20',
    aspect: 'aspect-[4/5]',
    width: 800,
    height: 1000,
  },
  {
    className:
      'col-span-1 lg:col-span-4',
    aspect: 'aspect-[3/4]',
    width: 600,
    height: 800,
  },
  {
    className:
      'col-span-2 lg:col-span-7 lg:col-start-6 lg:mt-8',
    aspect: 'aspect-[16/10]',
    width: 800,
    height: 500,
  },
  {
    className:
      'col-span-1 lg:col-span-5',
    aspect: 'aspect-square',
    width: 600,
    height: 600,
  },
  {
    className:
      'col-span-1 lg:col-span-5 lg:col-start-8 lg:mt-16',
    aspect: 'aspect-[4/5]',
    width: 800,
    height: 1000,
  },
]

export function LifeFragments({ fragments }: LifeFragmentsProps) {
  if (!fragments.length) return null

  return (
    <Section spacing="large" className="bg-background-elevated">
      <Container width="wide">
        <header
          className="
            grid
            items-end
            gap-8
            lg:grid-cols-12
          "
        >
          <div className="lg:col-span-6">
            <p className="font-body text-eyebrow font-semibold uppercase tracking-wider text-accent">
              Fragments
            </p>
            <h2 className="mt-4 font-display text-display-section font-medium">
              Life in photographs
            </h2>
            <p className="mt-6 max-w-md text-lead text-foreground-muted">
              Places, people, and ordinary days from different chapters.
            </p>
          </div>
          <div className="lg:col-span-3 lg:col-start-10 lg:justify-self-end">
            <TextLink href="/gallery">View the gallery</TextLink>
          </div>
        </header>

        <div
          className="
            mt-12
            grid
            grid-cols-2
            gap-3
            sm:gap-4
            lg:mt-16
            lg:grid-cols-12
            lg:gap-5
          "
        >
          {fragments.map((fragment, index) => {
            const layout = fragmentLayouts[index % fragmentLayouts.length]

            return (
              <Reveal
                key={fragment.id}
                className={layout.className}
                delay={index * 60}
              >
                <figure>
                  <div className={`relative ${layout.aspect} overflow-hidden rounded-[2px] border border-border bg-background`}>
                    <Image
                      src={fragment.src}
                      alt={fragment.alt}
                      fill
                      width={layout.width}
                      height={layout.height}
                      loading="lazy"
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    />
                  </div>
                  {(fragment.title || fragment.caption) && (
                    <figcaption className="mt-2 text-caption text-foreground-muted">
                      {fragment.title || fragment.caption}
                    </figcaption>
                  )}
                </figure>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
