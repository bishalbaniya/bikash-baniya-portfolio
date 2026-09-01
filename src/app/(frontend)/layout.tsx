import { Header } from '@/components/layout/Header'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { BackgroundMusicProvider } from '@/components/audio/BackgroundMusicProvider'
import { MusicControl } from '@/components/audio/MusicControl'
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
      <BackgroundMusicProvider audioSrc={settings?.background_music_url || '/audio/ambient/calm-journal.mp3'}>
        <Header siteName={siteName} />

        <main id="main-content" className="flex-1 flex flex-col">
          <PageTransition>
            {children}
          </PageTransition>
        </main>

        <MusicControl />
        <SiteFooter />
      </BackgroundMusicProvider>
    </ThemeAtmosphere>
  )
}

