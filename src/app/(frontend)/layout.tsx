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
  const musicUrl = settings?.background_music_url
  const isMusicEnabled =
    Boolean(musicUrl) &&
    musicUrl !== 'none' &&
    musicUrl !== 'disabled' &&
    musicUrl !== '' &&
    settings?.background_music_enabled !== false

  return (
    <ThemeAtmosphere>
      {settings?.favicon_url && (
        <link rel="icon" href={settings.favicon_url} key="dynamic-favicon" />
      )}
      <BackgroundMusicProvider
        audioSrc={isMusicEnabled ? (musicUrl || 'https://res.cloudinary.com/ereqj4va/video/upload/v1788409709/bikash-audio/calm-journal.mp3') : undefined}
        enabled={isMusicEnabled}
      >
        <Header siteName={siteName} />

        <main id="main-content" className="flex-1 flex flex-col">
          <PageTransition>
            {children}
          </PageTransition>
        </main>

        {isMusicEnabled && <MusicControl />}
        <SiteFooter />
      </BackgroundMusicProvider>
    </ThemeAtmosphere>
  )
}

