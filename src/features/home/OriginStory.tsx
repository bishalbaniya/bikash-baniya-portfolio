import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Reveal } from '@/components/motion/Reveal'
import { CMSRichText } from '@/components/cms/CMSRichText'
import Image from 'next/image'
import type { HomeOriginModel } from './home-types'

type OriginStoryProps = HomeOriginModel

export function OriginStory({
  eyebrow,
  title,
  introduction,
  story,
  image,
  href,
}: OriginStoryProps) {
  return (
    <Section spacing="large" className="bg-background">
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {image && (
            <Reveal className="lg:col-span-5">
              <figure>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-border bg-background-elevated">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  width={800}
                  height={600}
                  loading="lazy"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                </div>
              </figure>
            </Reveal>
          )}

          <Reveal
            className={
              image
                ? 'lg:col-span-6 lg:col-start-7'
                : 'lg:col-span-9'
            }
            delay={80}
          >
            <div className="border-t border-border pt-8 lg:pt-0 lg:border-t-0">
              <p className="font-body text-eyebrow font-semibold uppercase tracking-wider text-accent-secondary">
                {eyebrow}
              </p>

              <h2 className="mt-4 font-display text-display-section font-medium">
                {title}
              </h2>

              {introduction ? (
                <p className="mt-6 max-w-2xl text-lead text-foreground-muted">
                  {introduction}
                </p>
              ) : story ? (
                <div className="mt-6 max-w-2xl">
                  <CMSRichText data={story} />
                </div>
              ) : null}

              <div className="mt-10">
                <TextLink href={href}>Begin the full journey</TextLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
