import { Header } from '@/components/layout/Header'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { getSiteSettings } from '@/lib/cms-queries'

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSiteSettings()
  const siteName = settings?.siteName || 'Bikash Baniya'

  return (
    <>
      <Header siteName={siteName} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <SiteFooter />
    </>
  )
}
