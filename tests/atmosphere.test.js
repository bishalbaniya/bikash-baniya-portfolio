import { test, expect } from 'bun:test'
import { classify, generateCalendar, seasonAt, config, defaults } from '../src/lib/atmosphere/climate'
import { normalize, usable, particleDensity } from '../src/lib/atmosphere/weather'
import { forecast, aggregate, search } from '../src/lib/atmosphere/provider'
import { compose } from '../src/lib/atmosphere/compose'
import { localTime, instant, events } from '../src/lib/atmosphere/sky'
const city = {
  name: 'Kathmandu',
  latitude: 27.717,
  longitude: 85.32,
  elevation: 1400,
  timezone: 'Asia/Kathmandu',
}
const year = (temp = 15, range = 12, rain = 80) =>
  Array.from({ length: 12 }, (_, i) => ({
    temp: temp - range * Math.cos((i * Math.PI) / 6),
    rain: typeof rain === 'number' ? rain : rain(i),
    snow: 0,
  }))
const months = year()
const env = { city, months, settings: defaults, weather: null }
const noon = new Date('2025-06-21T06:15:00Z')
const raw = {
  temperature_2m: 5,
  weather_code: 0,
  cloud_cover: 0,
  precipitation: 0,
  snowfall: 0,
  relative_humidity_2m: 45,
  visibility: 13000,
  wind_speed_10m: 8,
  wind_direction_10m: 90,
  time: +noon / 1000,
}
test('temperature patterns follow both hemispheres without fixed month labels', () => {
  expect(classify(months)).toEqual(expect.arrayContaining(['spring', 'summer', 'autumn', 'winter']))
  expect(classify(year(15, -12))[0]).toBe('summer')
  expect(classify(months)[0]).toBe('winter')
  expect(classify(year(-7, 9))[7]).toBe('polar')
  expect(classify(year(26, 1, 155))[1]).toBe('equatorial')
  expect(classify(year(25, 9, 5))[1]).toBe('desert')
  expect(classify(year(17, 8, (i) => (i > 3 && i < 9 ? 10 : 125)))[6]).toBe('mediterranean')
  expect(classify(year(20, 9, (i) => (i >= 5 && i <= 8 ? 350 : 20)))[7]).toBe('monsoon')
  expect(classify(year(25, 3, (i) => (i % 2 ? 120 : 30)))).toEqual(expect.arrayContaining(['wet', 'dry']))
})
test('six season calendar blends cyclically, rejects invalid dates and strips simulations', () => {
  const calendar = ['01', '03', '05', '07', '09', '11'].map((m, i) => ({
    name: 'season ' + i,
    start: m + '-01',
    palette: i % 2 ? 'wet' : 'dry',
  }))
  expect(config({ ...defaults, calendar, weather: 'snow' }).weather).toBeUndefined()
  const at = (date) => seasonAt(date + 'T00:00', months, calendar)
  expect(at('2026-01-01').color).toBe(at('2025-12-31').color)
  expect(at('2026-01-07').color).not.toBe(at('2026-01-15').color)
  expect(() => config({ ...defaults, calendar: [calendar[0], calendar[0]] })).toThrow()
  expect(() => config({ ...defaults, calendar: [{ ...calendar[0], start: '02-30' }] })).toThrow()
})
test('quarter hour zone, DST change, local solar events and polar extremes', () => {
  expect(localTime(noon, city.timezone)).toBe('2025-06-21T12:00')
  expect(events(city, noon)).toMatchObject({ sunrise: '05:08', noon: '12:05', sunset: '19:02' })
  const ny = 'America/New_York'
  expect(instant('2025-03-09T03:30', ny) - instant('2025-03-09T01:30', ny)).toBe(3600000)
  const pole = { ...city, latitude: 78.2, longitude: 15.6, timezone: 'Arctic/Longyearbyen' }
  expect(events(pole, noon).sunset).toBe('—')
  const winter = new Date('2025-12-21T11:00:00Z')
  expect(events(pole, winter).sunrise).toBe('—')
  expect(compose({ ...env, city: pole }, winter).sunAlpha).toBe(0)
  expect(compose({ ...env, city: pole }, noon).sunAlpha).toBeGreaterThan(0)
  expect(compose(env, winter).weather).toBeNull()
})
test('moon fraction and cloud occlusion', () => {
  expect(compose(env, new Date('2024-04-08T18:21Z')).moon.fraction).toBeLessThan(0.01)
  expect(compose(env, new Date('2024-04-23T23:49Z')).moon.fraction).toBeGreaterThan(0.99)
  const overcast = compose({ ...env, weather: normalize({ ...raw, cloud_cover: 100 }) }, noon)
  expect(overcast.sunAlpha + overcast.moonAlpha).toBe(0)
})
test('precipitation follows only observations, which expire', () => {
  for (const [code, condition] of [
    [0, 'clear'],
    [3, 'clouds'],
    [45, 'fog'],
    [51, 'drizzle'],
    [63, 'rain'],
    [73, 'snow'],
    [95, 'thunderstorm'],
  ]) {
    const w = normalize({ ...raw, weather_code: code })
    expect(w.condition).toBe(condition)
    expect(usable(w, +noon + 3600000)).toEqual(w)
    expect(usable(w, +noon + 5400000)).toBeNull()
  }
  expect(() => normalize({ ...raw, visibility: null })).toThrow()
  expect(() => aggregate({ time: [] })).toThrow()
})
test('upstream failure retries once then rejects', async () => {
  const original = globalThis.fetch
  let count = 0
  try {
    globalThis.fetch = async () => {
      count++
      return new Response('', { status: 503 })
    }
    await expect(forecast(city)).rejects.toThrow()
    expect(count).toBe(2)
  } finally {
    globalThis.fetch = original
  }
})
function luminance(hex) {
  return [1, 3, 5].reduce((sum, i, j) => {
    const x = parseInt(hex.slice(i, i + 2), 16) / 255
    return sum + [0.2126, 0.7152, 0.0722][j] * (x < 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
  }, 0)
}
test('foreground, secondary text and links retain AA contrast through twilight', () => {
  for (let i = 0; i < 1440; i += 4) {
    const at = new Date(+noon + i * 60000)
    const { vars } = compose(env, at)
    for (const key of ['--foreground', '--foreground-muted', '--accent']) {
      const a = luminance(vars['--background']),
        b = luminance(vars[key])
      expect((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toBeGreaterThanOrEqual(4.5)
    }
  }
})
test('calendar handles constant climates, year wrap, dry and polar periods', () => {
  expect(generateCalendar(year(26, 1, 155))).toHaveLength(1)
  expect(
    seasonAt('2026-01-01T12:00', months, [{ name: 'Always', palette: 'wet', start: '06-01' }]).name,
  ).toBe('Always')
  expect(generateCalendar(year(-7, 9)).map((s) => s.name)).toContain('Polar summer')
  expect(generateCalendar(year(25, 9, 5)).map((s) => s.name)).toContain('Cool desert')
  expect(generateCalendar(year(20, 9, (i) => (i >= 5 && i <= 8 ? 350 : 20))).map((s) => s.name)).toEqual([
    'Pre-monsoon',
    'monsoon',
    'Post-monsoon',
    'Dry season',
  ])
})
test('simulated lunar phase cannot mutate the real sky', () => {
  const real = compose(env, noon).moon
  expect(compose(env, noon, 180).moon.fraction).toBe(1)
  expect(compose(env, noon, 0).moon.fraction).toBe(0)
  expect(compose(env, noon).moon).toEqual(real)
})
test('same-name locations retain distinct IDs and regions', async () => {
  const original = global.fetch
  global.fetch = async () =>
    Response.json({
      results: ['Illinois', 'Missouri'].map((admin1, i) => ({
        ...city,
        id: i + 1,
        name: 'Springfield',
        country: 'US',
        admin1,
      })),
    })
  try {
    expect((await search('Springfield')).map((c) => [c.id, c.region])).toEqual([
      [1, 'Illinois'],
      [2, 'Missouri'],
    ])
  } finally {
    global.fetch = original
  }
})

test('incomplete observations leave the seasonal and astronomical scene usable', () => {
  const reference = compose(env, noon)
  const broken = compose({ ...env, weather: { time: +noon, condition: 'rain' } }, noon)
  expect(broken.weather).toBeNull()
  expect(broken.vars).toEqual(reference.vars)
  const w = normalize({ ...raw, weather_code: 73 })
  const paused = compose({ ...env, weather: w, settings: { ...defaults, effects: false } }, noon)
  expect(paused.observation.condition).toBe('snow')
  expect(paused.strength).toBe(0)
  expect(compose({ ...env, weather: w }, new Date(+noon + 31 * 60000)).stale).toBe(true)
})

test('sun and moon follow separate low-left, high-center, low-right arcs', () => {
  const times = events(city, noon)
  const at = (time) => instant('2025-06-21T' + time, city.timezone)
  const morning = compose(env, new Date(+at(times.sunrise) + 1800000)).sun
  const midday = compose(env, at(times.noon)).sun
  const evening = compose(env, new Date(+at(times.sunset) - 1800000)).sun
  expect(morning.x).toBeLessThan(18)
  expect(evening.x).toBeGreaterThan(82)
  expect(midday.x).toBeCloseTo(50, 0)
  expect(midday.y).toBeLessThan(20)
  expect(Math.min(morning.y, evening.y)).toBeGreaterThan(45)
  const rise = compose(env, new Date(+at(times.moonrise) + 1800000)).moon
  const set = compose(env, new Date(+at(times.moonset) - 1800000)).moon
  expect(rise.x).toBeLessThan(18)
  expect(set.x).toBeGreaterThan(82)
  expect(Math.min(rise.y, set.y)).toBeGreaterThan(45)
})

test('near-new moons leave no disk or halo even high above the horizon', () => {
  for (const time of ['2024-04-08T06:15Z', '2024-04-09T06:15Z']) {
    const at = new Date(time)
    const scene = compose(env, at)
    expect(scene.moon.altitude).toBeGreaterThan(60)
    expect(scene.moonAlpha).toBe(0)
    expect(scene.vars).toEqual(compose(env, at, 0).vars)
  }
  const full = compose(env, new Date('2024-04-23T18:15Z'))
  expect(full.moonAlpha).toBeGreaterThan(0.99)
  expect(full.moon.scale).toBeGreaterThan(0.9)
  expect(full.moon.scale).toBeLessThan(1.12)
  expect(compose(env, new Date('2024-04-23T06:15Z')).moonAlpha).toBe(0)
})

test('snow responds to accumulation and interval independently of rain and wind', () => {
  const snowfall = (snow, interval = 900, precip = 0) =>
    particleDensity(normalize({ ...raw, weather_code: 73, snowfall: snow, interval, precipitation: precip }))
  expect(snowfall(0.01)).toBeLessThan(snowfall(0.2))
  expect(snowfall(0.2)).toBeLessThan(snowfall(1))
  expect(snowfall(0.2)).toBeCloseTo(snowfall(0.8, 3600))
  expect(snowfall(0.2)).toBe(snowfall(0.2, 900, 2))
  expect(particleDensity(normalize(raw))).toBe(0)
})

test('Studio previews both crescents and both gibbous phases at local moonset', () => {
  const at = new Date('2024-04-23T06:15Z')
  for (const angle of [45, 135, 225, 315]) {
    const scene = compose(env, at, angle)
    expect(scene.moonAlpha).toBeGreaterThan(0)
    expect(scene.moon.fraction).toBeCloseTo(angle === 45 || angle === 315 ? 0.1464 : 0.8536)
    expect(scene.moon.angle).toBe(angle < 180 ? 90 : -90)
  }
})
