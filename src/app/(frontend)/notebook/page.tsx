import { ReadingList } from '@/components/common/ReadingList'
import type { Metadata } from 'next'
import { getNotebookEntries, getSiteSettings } from '@/lib/cms-queries'
import { buildMetadata } from '@/lib/seo'
import { getNotebookPageStructuredData } from '@/lib/structured-data'
import { StructuredData } from '@/components/seo/StructuredData'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const description = settings?.siteDescription || 'Small thoughts and observations collected along the way.'

  return buildMetadata({
    title: 'Notebook',
    description,
    url: '/notebook',
    type: 'website',
  })
}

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
