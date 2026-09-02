import { getSiteSettings, getSiteProfile } from '@/lib/cms-queries'

export async function SiteFooter() {
  const [settings, profile] = await Promise.all([
    getSiteSettings(),
    getSiteProfile(),
  ])
  const siteName = settings?.siteName || profile?.fullName || 'Bikash Baniya'
  const contactEmail = profile?.contactEmail

  return (
    <footer className="mt-auto py-10 sm:py-12 bg-transparent text-foreground-muted">
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans">
          <div className="flex items-center gap-3">
            {settings?.logo_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.logo_url}
                alt={siteName}
                className="h-5 w-auto max-w-[80px] object-contain opacity-80"
              />
            )}
            <span className="font-display text-base font-medium text-foreground tracking-tight">
              {siteName}
            </span>
            {contactEmail && (
              <>
                <span className="text-foreground-faint">·</span>
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-foreground-muted hover:text-foreground transition-colors"
                >
                  {contactEmail}
                </a>
              </>
            )}
          </div>

          <p className="text-[11px] text-foreground-faint">
            © {new Date().getFullYear()} {siteName}. All memories & verses preserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

