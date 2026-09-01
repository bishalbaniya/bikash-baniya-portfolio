import Link from 'next/link'
import { getSiteSettings, getSiteProfile } from '@/lib/cms-queries'

export async function SiteFooter() {
  const [settings, profile] = await Promise.all([
    getSiteSettings(),
    getSiteProfile(),
  ])
  const siteName = settings?.siteName || profile?.fullName || 'Bikash Baniya'

  return (
    <footer className="mt-auto border-t border-border/70 bg-background/50 py-16">
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-8 pb-12 border-b border-border/50">
          <div className="space-y-2 max-w-sm">
            <span className="font-display text-2xl font-medium tracking-tight text-foreground">
              {siteName}
            </span>
            <p className="text-xs text-foreground-muted leading-relaxed font-sans">
              A digital collection of memories, stanzas, and chapters carried from Manahari to South Korea.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-xs font-medium tracking-wider uppercase text-foreground-muted">
            <Link href="/journey" className="hover:text-foreground transition-colors">
              Journey
            </Link>
            <Link href="/poetry" className="hover:text-foreground transition-colors">
              Poetry
            </Link>
            <Link href="/gallery" className="hover:text-foreground transition-colors">
              Memories
            </Link>
            <Link href="/notebook" className="hover:text-foreground transition-colors">
              Notebook
            </Link>
            <Link href="/about" className="hover:text-foreground transition-colors">
              About
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-foreground-faint font-sans">
          <p>© {new Date().getFullYear()} {siteName}. All words & photographs preserved.</p>
          <p className="italic">Written & remembered with care.</p>
        </div>
      </div>
    </footer>
  )
}
