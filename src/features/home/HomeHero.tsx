import { Container } from '@/components/ui/Container'
import { TextLink } from '@/components/ui/TextLink'
import Image from 'next/image'
import type { HomeHeroModel } from './home-types'

type HomeHeroProps = HomeHeroModel

export function HomeHero({
  name,
  eyebrow,
  introduction,
  image,
}: HomeHeroProps) {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="border-b border-border bg-background"
    >
      <Container width="wide">
        <div
          className="
            grid
            min-h-[calc(100svh-5rem)]
            items-center
            gap-12
            py-14
            sm:py-16
            lg:grid-cols-12
            lg:gap-16
            lg:py-20
          "
        >
          <div className={image ? 'lg:col-span-7' : 'lg:col-span-9'}>
            {eyebrow && (
              <p className="font-body text-eyebrow font-semibold uppercase tracking-wider text-accent">
                {eyebrow}
              </p>
            )}

            <h1
              id="home-hero-title"
              className="mt-4 font-display text-display-hero font-medium text-foreground"
            >
              {name}
            </h1>

            {introduction && (
              <p className="mt-6 max-w-xl text-lead text-foreground-muted">
                {introduction}
              </p>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <TextLink href="/journey">Read the journey</TextLink>
              <TextLink href="/poetry">Read the writing</TextLink>
            </div>
          </div>

          {image && (
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-[2px] border border-border bg-background-elevated">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  width={800}
                  height={1000}
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 30vw"
                />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}
