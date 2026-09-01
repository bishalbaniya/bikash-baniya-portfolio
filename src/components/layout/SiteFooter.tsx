import { getSiteSettings } from '@/lib/cms-queries'

export async function SiteFooter() {
  const settings = await getSiteSettings()
  const siteName = settings?.siteName || 'Bikash Baniya'

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-8 md:px-8 md:py-12 lg:px-12">
        <p className="text-sm text-foreground-muted">{siteName}</p>
      </div>
    </footer>
  )
}
