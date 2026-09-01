import { Header } from '@/components/layout/Header'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { MobileBottomNav } from '@/components/layout/MobileBottomNav'
import { BackgroundMusic } from '@/components/audio/BackgroundMusic'
import { PageTransition } from '@/components/common/PageTransition'
import { getSiteSettings } from '@/lib/cms-queries'

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSiteSettings()
  const siteName = settings?.siteName || 'Bikash Baniya'

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground pb-16 md:pb-0">
      <Header siteName={siteName} />

      <main id="main-content" className="flex-1 flex flex-col">
        <PageTransition>
          {children}
        </PageTransition>
      </main>

      <BackgroundMusic />
      <SiteFooter />
      <MobileBottomNav />
    </div>
  )
}
