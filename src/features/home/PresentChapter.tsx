import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { Reveal } from '@/components/motion/Reveal'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { SmartImage } from '@/components/media/SmartImage'
import type { HomePresentModel } from './home-types'

type PresentChapterProps = HomePresentModel

export function PresentChapter({
  eyebrow,
  title,
  introduction,
  story,
  image,
  journeyHref,
  aboutHref,
}: PresentChapterProps) {
  return (
    <Section
      spacing="chapter"
      className="bg-dark-background text-dark-foreground border-t border-dark-border"
      dataCursorTheme="dark"
    >
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal
            className={
              image
                ? 'lg:col-span-7'
                : 'lg:col-span-8'
            }
          >
            <div>
              <p className="font-body text-eyebrow font-semibold uppercase tracking-wider text-dark-muted">
                {eyebrow}
              </p>

              <h2 className="mt-6 font-display text-display-section font-medium text-dark-foreground">
                {title}
              </h2>

              {introduction ? (
                <p className="mt-6 max-w-xl text-lead text-dark-muted">
                  {introduction}
                </p>
              ) : story ? (
                <div className="mt-6 max-w-xl">
                  <CMSRichText
                    data={story}
                    className="text-lead text-dark-muted"
                  />
                </div>
              ) : null}

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <TextLink href={journeyHref} tone="inverse">
                  Continue the journey
                </TextLink>
                <TextLink href={aboutHref} tone="inverse">
                  About Bikash
                </TextLink>
              </div>

              <div className="mt-14 border-t border-dark-border pt-8">
                <p
                  className="
                    font-display
                    text-2xl
                    italic
                    text-dark-foreground
                    sm:text-3xl
                  "
                >
                  The chapter is still unfolding.
                </p>
              </div>
            </div>
          </Reveal>

          {image && (
            <Reveal className="lg:col-span-4 lg:col-start-9" delay={80}>
              <figure>
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-dark-border bg-dark-background">
                <SmartImage
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 30vw"
                />
                </div>
              </figure>
            </Reveal>
          )}
        </div>
      </Container>
    </Section>
  )
}
