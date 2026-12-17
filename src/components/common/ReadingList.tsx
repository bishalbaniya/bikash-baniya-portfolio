import Link from 'next/link'
import type { Poem } from '@/lib/types/database'
import type { NotebookEntries } from '@/lib/cms-types'
function poemPreview(poem: Poem) {
  const lines = poem.full_poem
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .slice(0, 3)
  return lines.join('\n') || poem.first_line || ''
}

export function ReadingList({ items }: { items: (Poem | NotebookEntries)[] }) {
  if (!items.length) return <p>Nothing published yet.</p>
  return (
    <ul className="reading">
      {items.map((item, index) => {
        const poem = 'full_poem' in item
        return (
          <li key={item.id}>
            <Link prefetch={index < 3 ? true : null} href={(poem ? '/poetry/' : '/notebook/') + item.slug}>
              <div lang={item.language || 'en'}>
                <h3>{item.title}</h3>
                <p className={poem ? 'poem-preview' : undefined}>
                  {poem ? poemPreview(item) : item.content.slice(0, 185)}
                </p>
              </div>
              <span>
                {[poem ? item.written_location : item.location, poem ? item.written_at : item.entryDate]
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
