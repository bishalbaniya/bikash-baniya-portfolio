import type { Metadata } from 'next'
import { PoetryIntro } from '@/features/poetry/PoetryIntro'
import { PoetryList } from '@/features/poetry/PoetryList'
import { getPoems } from '@/lib/cms-queries'

export const metadata: Metadata = {
  title: 'Poetry | Bikash Baniya',
  description: 'Poems and ghazals written across different chapters of my journey.',
}

export default async function PoetryPage() {
  const poems = await getPoems()

  return (
    <>
      <PoetryIntro />
      <PoetryList poems={poems.docs} />
    </>
  )
}
