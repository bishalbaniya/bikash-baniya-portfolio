import 'server-only'
import { unstable_cache } from 'next/cache'
import { createAdminClient } from '../supabase/admin'
import {
  type Config,
  type City,
  type Month,
  type Calendar,
  generateCalendar,
  config,
  defaults,
} from './climate'
import { type Weather, usable } from './weather'
import { type Environment } from './compose'
import { lookup, forecast, climate } from './provider'
type CacheRow = { fetched_at: string | null; observation: Weather | null }
async function weather(city: City, cached: CacheRow | null): Promise<Weather | null> {
  const previous = usable(cached?.observation ?? null, Date.now())
  if (previous && cached?.fetched_at && Date.now() - Date.parse(cached.fetched_at) < 720000) return previous
  const db = createAdminClient()
  const { data: claimed } = await db.rpc('claim_weather', { city: city.id })
  if (claimed) {
    try {
      const observation = usable(await forecast(city), Date.now())
      if (observation) {
        await db
          .from('weather_cache')
          .update({ observation, fetched_at: new Date().toISOString() })
          .eq('location_id', city.id)
          .throwOnError()
        return observation
      }
    } catch {
      console.warn('Weather refresh failed for city', city.id)
    }
  }
  return previous
}
export async function environment(id: number, resolve = false, refresh = false): Promise<Environment> {
  if (!Number.isSafeInteger(id) || id <= 0) throw Error('Select a valid city')
  const db = createAdminClient()
  const [location, profile, cache] = await Promise.all([
    db.from('atmosphere_locations').select('*').eq('id', id).maybeSingle<City>().throwOnError(),
    db
      .from('climate_profiles')
      .select('months,calendar')
      .eq('location_id', id)
      .maybeSingle<{ months: Month[]; calendar: Calendar }>()
      .throwOnError(),
    db.from('weather_cache').select('observation,fetched_at').eq('location_id', id).maybeSingle<CacheRow>(),
  ])
  let city = location.data
  if (!city && resolve) {
    city = await lookup(id)
    await db.from('atmosphere_locations').upsert(city).throwOnError()
  }
  if (!city) throw Error('City unavailable')
  let months = profile.data?.months
  let automatic = profile.data?.calendar
  if (!months && resolve) {
    months = await climate(city)
    automatic = generateCalendar(months)
    await db.from('climate_profiles').upsert({ location_id: id, months, calendar: automatic }).throwOnError()
  }
  if (!months) throw Error('Missing climate profile')
  if (refresh) {
    // Expire freshness without deleting the last good observation or interrupting a lease.
    await db.from('weather_cache').update({ fetched_at: null }).eq('location_id', id).throwOnError()
    if (cache.data) cache.data.fetched_at = null
  }
  return { city, months, automatic, weather: await weather(city, cache.data), settings: defaults }
}
export async function live(): Promise<Environment | null> {
  const db = createAdminClient()
  const { data } = await db
    .from('site_settings')
    .select('active_location,atmosphere')
    .eq('id', 1)
    .single()
    .throwOnError()
  if (!data.active_location) return null
  return { ...(await environment(data.active_location)), settings: config(data.atmosphere) }
}

// Fetch only the published scene in one database round trip. The API handles
// provider refreshes after hydration, independently of the first HTML response.
type Snapshot = {
  atmosphere: Config
  location:
    | (City & {
        profile: { months: Month[]; calendar: Calendar }
        cache: CacheRow | null
      })
    | null
}

export const initialSky = unstable_cache(
  async () => {
    const { data } = await createAdminClient()
      .from('site_settings')
      .select(
        'atmosphere,location:atmosphere_locations(id,name,country,region,latitude,longitude,elevation,timezone,profile:climate_profiles(months,calendar),cache:weather_cache(observation,fetched_at))',
      )
      .eq('id', 1)
      .single<Snapshot>()
      .throwOnError()
    if (!data.location) return null
    const { profile, cache, ...city } = data.location
    return {
      scene: {
        city,
        months: profile.months,
        automatic: profile.calendar,
        settings: config(data.atmosphere),
        weather: cache?.observation ?? null,
      },
      fetchedAt: cache?.fetched_at ?? null,
    }
  },
  ['published-sky'],
  { revalidate: 60, tags: ['journal'] },
)
