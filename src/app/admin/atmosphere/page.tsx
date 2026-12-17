import { getProfile } from '@/lib/queries/profile'
import { initial } from './actions'
import { Studio } from './Studio'
export default async function Page() {
  let env
  try {
    env = await initial()
  } catch (error) {
    const code = error && typeof error === 'object' && 'code' in error ? String(error.code) : ''
    const message = ['PGRST205', 'PGRST204', '42P01', '42703'].includes(code)
      ? 'Atmosphere needs the database update. Apply 20261216000000_atmosphere.sql once in Supabase, then reload this page.'
      : error instanceof Error &&
          ['Missing Supabase service key', 'Administrator access required'].includes(error.message)
        ? error.message
        : 'Unable to load atmosphere settings. Check the Supabase connection and retry.'
    return <p role="alert">{message}</p>
  }
  const profile = await getProfile()
  return <Studio portrait={profile?.profile_image ?? null} initial={env} timestamp={new Date().getTime()} />
}
