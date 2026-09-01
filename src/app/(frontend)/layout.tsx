import { Header } from '@/components/layout/Header'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { BackgroundMusic } from '@/components/audio/BackgroundMusic'
import { PageTransition } from '@/components/common/PageTransition'
import { ThemeAtmosphere } from '@/components/common/ThemeAtmosphere'
import { getSiteSettings } from '@/lib/cms-queries'

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSiteSettings()
  const siteName = settings?.siteName || 'Bikash Baniya'

  return (
    <ThemeAtmosphere>
      <Header siteName={siteName} />

      <main id="main-content" className="flex-1 flex flex-col">
        <PageTransition>
          {children}
        </PageTransition>
      </main>

      <BackgroundMusic />
      <SiteFooter />
    </ThemeAtmosphere>
  )
}

