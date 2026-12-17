import { getProfile } from '@/lib/queries/profile'
import { getSiteSettings } from '@/lib/queries/settings'
export async function SiteFooter() {
  const [profile, settings] = await Promise.all([getProfile(), getSiteSettings()])
  const email = profile?.contact_email || settings?.contact_email
  return (
    <footer className="wrap colophon">
      <span>© {new Date().getFullYear()} Bikash Baniya</span>
      {email && <a href={'mailto:' + email}>{email}</a>}
      <span>
        Weather &amp; climate by <a href="https://open-meteo.com/">Open-Meteo</a> ·{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </span>
    </footer>
  )
}
