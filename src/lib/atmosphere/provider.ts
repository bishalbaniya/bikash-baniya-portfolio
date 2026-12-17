import type { City, Month } from './climate'
import { normalize } from './weather'
async function request(url: string, timeout = 4500) {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(timeout), cache: 'no-store' })
      if (!res.ok) throw Error('Provider unavailable')
      return await res.json()
    } catch {
      if (i) throw Error('Open-Meteo unavailable. Please retry later.')
    }
  }
}
const geo = 'https://geocoding-api.open-meteo.com/v1/'
function resolve(c: City & { admin1?: string; admin2?: string }): City {
  const { id, name, country, latitude, longitude, elevation, timezone } = c
  if (
    !Number.isSafeInteger(id) ||
    !name ||
    !country ||
    !timezone ||
    ![latitude, longitude, elevation].every(Number.isFinite) ||
    Math.abs(latitude) > 90 ||
    Math.abs(longitude) > 180
  )
    throw Error('Incomplete location')
  new Intl.DateTimeFormat('en', { timeZone: timezone })
  return {
    id,
    name,
    country,
    latitude,
    longitude,
    elevation,
    timezone,
    region: [c.admin2, c.admin1].filter((part) => part && part !== name).join(', '),
  }
}
export async function search(query: string): Promise<City[]> {
  if (typeof query !== 'string' || query.trim().length < 2 || query.length > 90)
    throw Error('Enter a city name')
  const { results = [] } = await request(geo + 'search?count=40&name=' + encodeURIComponent(query.trim()))
  return results.flatMap((r: City) => {
    try {
      return [resolve(r)]
    } catch {
      return []
    }
  })
}
export async function lookup(id: number) {
  const city = resolve(await request(geo + 'get?id=' + id))
  if (city.id !== id) throw Error('City unavailable')
  return city
}
const coords = (c: City) =>
  new URLSearchParams({ latitude: String(c.latitude), longitude: String(c.longitude), timezone: c.timezone })
export async function forecast(c: City) {
  const data = await request(
    'https://api.open-meteo.com/v1/forecast?' +
      coords(c) +
      '&timeformat=unixtime&current=temperature_2m,relative_humidity_2m,precipitation,snowfall,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,visibility',
  )
  return normalize(data.current)
}
export function aggregate(days: {
  temperature_2m_mean: number[]
  precipitation_sum: number[]
  snowfall_sum: number[]
  time: string[]
}): Month[] {
  const months = Array.from({ length: 12 }, () => ({ temp: 0, rain: 0, snow: 0, count: 0 }))
  days.time.forEach((date, i) => {
    const m = months[Number(date.slice(5, 7)) - 1]
    const t = days.temperature_2m_mean[i],
      p = days.precipitation_sum[i],
      s = days.snowfall_sum[i]
    if (![t, p, s].every(Number.isFinite)) return
    m.temp += t
    m.rain += p
    m.snow += s
    m.count++
  })
  return months.map(({ temp, rain, snow, count }) => {
    if (count < 260) throw Error('Incomplete climate record')
    return { temp: temp / count, rain: rain / 10, snow: snow / 10 }
  })
}
export async function climate(c: City) {
  const data = await request(
    'https://archive-api.open-meteo.com/v1/archive?' +
      coords(c) +
      '&start_date=2015-01-01&end_date=2024-12-31&models=era5&daily=temperature_2m_mean,precipitation_sum,snowfall_sum',
    15000,
  )
  return aggregate(data.daily)
}
