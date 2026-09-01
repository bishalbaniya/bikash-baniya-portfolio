import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { TextLink } from '@/components/ui/TextLink'
import { Eyebrow } from '@/components/typography/Eyebrow'

export default function DesignSystemPage() {
  return (
    <main>
      <Container width="narrow">
        <Section spacing="default">
          <Eyebrow>Internal Preview</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Design System
          </h1>
          <p className="mt-6 text-lg leading-8 text-foreground-muted">
            Phase 03 foundation. This page is for development reference only.
          </p>
        </Section>

        <Section spacing="compact">
          <h2 className="text-2xl font-semibold tracking-tight">Typography</h2>
          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm text-foreground-muted">Display / Editorial</p>
              <p className="mt-2 font-display text-5xl leading-display tracking-tight">
                Cormorant Garamond
              </p>
            </div>
            <div>
              <p className="text-sm text-foreground-muted">Body / UI</p>
              <p className="mt-2 font-body text-xl leading-body">
                Manrope — The quick brown fox jumps over the lazy dog.
              </p>
            </div>
            <div>
              <p className="text-sm text-foreground-muted">Devanagari / Poetry</p>
              <p className="mt-2 font-devanagari text-2xl leading-poetry">
                कविता — मनाहारी
              </p>
            </div>
          </div>
        </Section>

        <Section spacing="compact">
          <h2 className="text-2xl font-semibold tracking-tight">Color Tokens</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { name: 'Ink', var: '--color-ink' },
              { name: 'Midnight', var: '--color-midnight' },
              { name: 'Paper', var: '--color-paper' },
              { name: 'Soft Paper', var: '--color-soft-paper' },
              { name: 'Stone', var: '--color-stone' },
              { name: 'Muted Ink', var: '--color-muted-ink' },
              { name: 'Muted Blue', var: '--color-muted-blue' },
              { name: 'Forest', var: '--color-forest' },
              { name: 'Warm Amber', var: '--color-warm-amber' },
            ].map((color) => (
              <div key={color.name} className="flex items-center gap-3">
                <span
                  className="h-10 w-10 rounded-md border border-border"
                  style={{ backgroundColor: `var(${color.var})` }}
                />
                <div>
                  <p className="text-sm font-medium">{color.name}</p>
                  <p className="text-xs text-foreground-muted">{color.var}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section spacing="compact">
          <h2 className="text-2xl font-semibold tracking-tight">Buttons</h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
        </Section>

        <Section spacing="compact">
          <h2 className="text-2xl font-semibold tracking-tight">Text Links</h2>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <TextLink href="#">Default link</TextLink>
            <TextLink href="#" onClick={() => {}}>
              With handler
            </TextLink>
          </div>
        </Section>

        <Section spacing="compact">
          <h2 className="text-2xl font-semibold tracking-tight">Editorial Labels</h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Eyebrow>Chapter 01</Eyebrow>
            <Eyebrow>Manahari</Eyebrow>
            <Eyebrow>Poetry</Eyebrow>
            <Eyebrow>2024</Eyebrow>
          </div>
        </Section>

        <Section spacing="compact">
          <h2 className="text-2xl font-semibold tracking-tight">Spacing Scale</h2>
          <div className="mt-8 flex flex-wrap items-end gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((size) => (
              <div key={size} className="flex flex-col items-center gap-2">
                <div
                  className="w-8 bg-foreground/10 rounded-sm"
                  style={{ height: `var(--space-${size})` }}
                />
                <span className="text-xs text-foreground-muted">{size}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section spacing="compact">
          <h2 className="text-2xl font-semibold tracking-tight">Hero Copy (Locked)</h2>
          <div className="mt-8 max-w-2xl">
            <p className="text-2xl leading-relaxed tracking-tight sm:text-3xl">
              Some journeys are measured in kilometres.
              <br />
              Others unfold through classrooms, pages, people and years.
              <br />
              <span className="mt-4 block">Mine began in Manahari.</span>
            </p>
          </div>
        </Section>

        <Section spacing="compact">
          <h2 className="text-2xl font-semibold tracking-tight">Container Widths</h2>
          <div className="mt-8 space-y-4">
            {(['default', 'wide', 'narrow', 'reading'] as const).map((width) => (
              <div key={width}>
                <p className="text-xs text-foreground-muted uppercase tracking-wider mb-2">
                  {width}
                </p>
                <Container width={width}>
                  <div className="border border-border rounded-sm bg-background-elevated/50 p-4">
                    <span className="text-sm text-foreground-muted">
                      Container — {width}
                    </span>
                  </div>
                </Container>
              </div>
            ))}
          </div>
        </Section>
      </Container>
    </main>
  )
}
