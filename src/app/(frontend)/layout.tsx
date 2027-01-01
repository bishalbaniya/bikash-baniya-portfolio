import { connection } from 'next/server'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { BackgroundMusicProvider } from '@/components/audio/BackgroundMusicProvider'
import { getSiteSettings } from '@/lib/queries/settings'
import { initialSky } from '@/lib/atmosphere/store'
import { Atmosphere } from '@/components/atmosphere/Atmosphere'
export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  await connection()
  const [settings, snapshot] = await Promise.all([getSiteSettings(), initialSky().catch(() => null)])
  const src = settings?.background_music_url
  const music = !!src && !['none', 'disabled'].includes(src) && settings?.background_music_enabled !== false
  return (
    <BackgroundMusicProvider
      enabled={music}
      audioSrc={src}
      initialVolume={settings?.default_music_volume}
      poetryVolume={settings?.poetry_music_volume}
    >
      <Atmosphere
        initial={snapshot?.scene ?? null}
        now={new Date().getTime()}
        fetchedAt={snapshot?.fetchedAt ?? null}
      >
        <main className="wrap" id="content">
          {children}
        </main>
        <SiteFooter />
      </Atmosphere>
    </BackgroundMusicProvider>
  )
}
