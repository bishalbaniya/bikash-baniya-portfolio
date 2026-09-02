import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, MapPin, Calendar, Quote } from 'lucide-react'
import { getMemoryById, getMemories } from '@/lib/queries/memories'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

type MemorySlugPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const { docs } = await getMemories()
  return docs.map((m) => ({ slug: m.id }))
}

export async function generateMetadata({ params }: MemorySlugPageProps): Promise<Metadata> {
  const { slug } = await params
  const memory = await getMemoryById(slug)

  if (!memory) {
    return buildMetadata({ title: 'Memory not found | Bikash Baniya', url: `/memories/${slug}` })
  }

  return buildMetadata({
    title: `${memory.title || memory.category} | Bikash Baniya`,
    description: memory.description || memory.quote_or_thought || undefined,
    image: memory.image ? { url: memory.image, width: 1200, height: 800 } : undefined,
    url: `/memories/${memory.id}`,
    type: 'article',
  })
}

function formatDate(dateString: string | undefined | null): string {
  if (!dateString) return ''
  try {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return dateString
  }
}

export default async function MemorySlugPage({ params }: MemorySlugPageProps) {
  const { slug } = await params
  const [memory, { docs: allMemories }] = await Promise.all([
    getMemoryById(slug),
    getMemories(),
  ])

  if (!memory) notFound()

  const currentIndex = allMemories.findIndex((m) => m.id === slug)
  const previous = currentIndex > 0 ? allMemories[currentIndex - 1] : null
  const next = currentIndex < allMemories.length - 1 ? allMemories[currentIndex + 1] : null

  return (
    <div className="bg-gallery-bg text-gallery-text min-h-screen">
      {/* Navigation bar */}
      <div className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12 pt-6 sm:pt-8">
        <Link
          href="/memories"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-gallery-muted hover:text-gallery-text transition-colors font-sans"
          aria-label="Back to Memories"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Memories</span>
        </Link>
      </div>

      {/* Hero Image */}
      {memory.image && (
        <div
          className="mt-6 sm:mt-8 mx-auto max-w-5xl px-6 sm:px-8 md:px-12"
          data-cursor="image"
        >
          <div className="relative w-full overflow-hidden rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.15)] aspect-[4/3] sm:aspect-[16/9]">
            <Image
              src={memory.image}
              alt={memory.title || memory.category}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1000px"
              priority
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="mx-auto max-w-3xl px-6 sm:px-8 md:px-12 py-10 sm:py-14 space-y-8">
        {/* Category + Date + Location */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-sans uppercase tracking-widest text-gallery-muted">
          <span className="rounded-full border border-gallery-border px-3 py-0.5 font-medium">
            {memory.category}
          </span>
          {memory.date && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3 w-3" />
              {formatDate(memory.date)}
            </span>
          )}
          {memory.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3" />
              {memory.location}
            </span>
          )}
        </div>

        {/* Title */}
        {memory.title && (
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-gallery-text font-normal tracking-tight leading-[1.2]">
            {memory.title}
          </h1>
        )}

        {/* Pull-quote */}
        {memory.quote_or_thought && (
          <blockquote className="relative pl-5 border-l-2 border-gallery-accent/40 font-display text-xl sm:text-2xl text-gallery-text/80 italic leading-relaxed">
            <Quote
              className="absolute -left-1.5 -top-1 h-4 w-4 text-gallery-accent/60"
              aria-hidden="true"
            />
            &ldquo;{memory.quote_or_thought}&rdquo;
          </blockquote>
        )}

        {/* Story / Caption */}
        {memory.description && (
          <div className="prose prose-sm sm:prose-base max-w-none text-gallery-text/90 font-sans leading-relaxed">
            <p>{memory.description}</p>
          </div>
        )}

        {/* Signature */}
        <div className="pt-4 text-xs text-gallery-muted font-sans italic border-t border-gallery-border/40">
          — Bikash Baniya
          {memory.location && <span>, {memory.location}</span>}
        </div>
      </div>

      {/* Previous / Next */}
      {(previous || next) && (
        <nav
          aria-label="Memory navigation"
          className="mx-auto max-w-5xl px-6 sm:px-8 md:px-12 pb-16 grid grid-cols-2 gap-4 text-xs font-sans"
        >
          {previous ? (
            <Link
              href={`/memories/${previous.id}`}
              className="group flex flex-col gap-1 p-4 sm:p-5 rounded-xl border border-gallery-border bg-gallery-elevated hover:border-gallery-accent transition-all shadow-soft"
              aria-label={`Previous memory: ${previous.title || previous.category}`}
            >
              <span className="text-[10px] uppercase tracking-wider text-gallery-muted flex items-center gap-1">
                <ArrowLeft className="h-3 w-3" />
                Previous
              </span>
              <span className="font-display text-sm sm:text-base font-medium text-gallery-text group-hover:text-gallery-accent truncate">
                {previous.title || previous.category}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/memories/${next.id}`}
              className="group flex flex-col gap-1 text-right p-4 sm:p-5 rounded-xl border border-gallery-border bg-gallery-elevated hover:border-gallery-accent transition-all shadow-soft"
              aria-label={`Next memory: ${next.title || next.category}`}
            >
              <span className="text-[10px] uppercase tracking-wider text-gallery-muted flex items-center gap-1 justify-end">
                Next
                <ArrowRight className="h-3 w-3" />
              </span>
              <span className="font-display text-sm sm:text-base font-medium text-gallery-text group-hover:text-gallery-accent truncate">
                {next.title || next.category}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      )}
    </div>
  )
}
