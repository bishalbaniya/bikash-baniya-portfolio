import { connection } from 'next/server'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { BackgroundMusicProvider } from '@/components/audio/BackgroundMusicProvider'
import { getSiteSettings } from '@/lib/queries/settings'
import { live } from '@/lib/atmosphere/store'
import { Atmosphere } from '@/components/atmosphere/Atmosphere'
export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  await connection()
  const [settings, env] = await Promise.all([getSiteSettings(), live().catch(() => null)])
  const src = settings?.background_music_url
  const music = !!src && !['none', 'disabled'].includes(src) && settings?.background_music_enabled !== false
  return (
    <BackgroundMusicProvider enabled={music} audioSrc={src} initialVolume={settings?.default_music_volume}>
      <Atmosphere initial={env} now={new Date().getTime()}>
        <main className="wrap" id="content">
          {children}
        </main>
        <SiteFooter />
      </Atmosphere>
    </BackgroundMusicProvider>
  )
}
