import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { TextLink } from '@/components/ui/TextLink'
import { PoetryListItem } from './PoetryListItem'
import { PoetryEmptyState } from './PoetryEmptyState'
import type { Poems } from '@/lib/cms-types'

export type Poem = Poems

type PoetryListProps = {
  poems: Poems[]
}

export function PoetryList({ poems }: PoetryListProps) {
  if (!poems.length) {
    return <PoetryEmptyState />
  }

  const featured = poems.find((poem) => poem.featured)
  const rest = poems.filter((poem) => !poem.featured)

  return (
    <Section spacing="large" className="bg-background">
      <Container width="wide">
        {featured && (
            <div className="mb-16">
              <PoetryListItem poem={featured} featured />
            </div>
          )}
          <div className="space-y-0">
            {rest.map((poem, index) => (
              <PoetryListItem key={poem.id} poem={poem} index={index} />
            ))}
          </div>
          <div className="mt-16">
            <TextLink href="/poetry">View all poetry</TextLink>
          </div>
        </Container>
    </Section>
  )
}
