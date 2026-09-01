import Link from 'next/link'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Eyebrow } from '@/components/typography/Eyebrow'
import { PoemMetadata } from './PoemMetadata'
import { ReadingControlsClient } from './ReadingControlsClient'
import { CopyLink } from './CopyLink'
import { AudioReading } from './AudioReading'
import { PoemNavigation } from './PoemNavigation'
import type { Poem } from './PoetryList'
import { Reveal } from '@/components/motion/Reveal'
import { CMSRichText } from '@/components/cms/CMSRichText'
import { getMediaUrl } from '@/lib/media'

type PoemReaderProps = {
  poem: Poem
  previous?: Poem
  next?: Poem
}

export function PoemReader({ poem, previous, next }: PoemReaderProps) {
  const audioUrl = getMediaUrl(poem.audioReading)

  return (
    <Section spacing="large" className="bg-background" data-reading-controls>
      <Container width="narrow">
        <div className="flex flex-wrap items-center justify-between gap-4">
              <Eyebrow>
                <Link href="/poetry" className="hover:text-foreground transition-colors duration-260">
                  ← Poetry
                </Link>
              </Eyebrow>
              <ReadingControlsClient />
            </div>

            <Reveal>
              <header className="mt-10">
                <h1 className="font-display text-4xl leading-display tracking-tight sm:text-5xl">
                  {poem.title}
                </h1>
                <div className="mt-6">
                  <PoemMetadata poem={poem} />
                </div>
              </header>
            </Reveal>

            <Reveal delay={80}>
              <article className="poem-body mt-12">
                {poem.body ? (
                  <CMSRichText data={poem.body} variant="poem" />
                ) : (
                  <p className="text-foreground-muted">Poem text will appear here.</p>
                )}
              </article>
            </Reveal>

            <AudioReading audioUrl={audioUrl} />

            <Reveal delay={120}>
              <footer className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CopyLink href={`/poetry/${poem.slug}`} />
                <p className="text-sm text-foreground-muted">— Bikash Baniya</p>
              </footer>
            </Reveal>

            <PoemNavigation previous={previous} next={next} />
      </Container>
    </Section>
  )
}
