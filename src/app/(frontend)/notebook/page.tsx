import { ReadingList } from '@/components/common/ReadingList'
import type { Metadata } from 'next'
import { getNotebookEntries } from '@/lib/cms-queries'
import { buildMetadata } from '@/lib/seo'
import { getNotebookPageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export const metadata: Metadata = buildMetadata({
  title: 'Notebook',
  description: 'Read personal essays, short reflections and everyday observations from the notebook of Bikash Baniya.',
  url: '/notebook',
})

export default async function NotebookPage() {
  const { docs } = await getNotebookEntries()

  const structuredDataPromise = getNotebookPageStructuredData(
    docs.map((entry) => ({
      title: entry.title || 'Untitled',
      slug: entry.slug,
      content: entry.content,
      entryDate: entry.entryDate || undefined,
    })),
  )

  return (
    <section className="shelf">
      <StructuredData scripts={structuredDataPromise} />
      <h1>Notebook</h1>
      <ReadingList items={docs} />
    </section>
  )
}
