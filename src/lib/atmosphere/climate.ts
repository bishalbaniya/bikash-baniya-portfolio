export type City = {
  id: number
  name: string
  country: string
  region: string
  latitude: number
  longitude: number
  elevation: number
  timezone: string
}
export type Month = { temp: number; rain: number; snow: number }
export const colors = {
  winter: '#c5dbef',
  spring: '#cce5bd',
  summer: '#fff0cc',
  autumn: '#f4c797',
  wet: '#cde5df',
  dry: '#f8e7cf',
  monsoon: '#a8ccc0',
  desert: '#f6d6af',
  mediterranean: '#f6e7bf',
  equatorial: '#d7e8dc',
  polar: '#e2efff',
  neutral: '#f7f5ee',
}
export type Season = keyof typeof colors
export type Calendar = { start: string; name: string; palette: Season }[]
export type Config = { effects: boolean; intensity: number; calendar: Calendar }
export const defaults: Config = { effects: true, intensity: 0.55, calendar: [] }
export function config(raw: Config): Config {
  if (
    !raw ||
    typeof raw.effects !== 'boolean' ||
    !Number.isFinite(raw.intensity) ||
    raw.intensity < 0 ||
    raw.intensity > 1 ||
    !Array.isArray(raw.calendar) ||
    raw.calendar.length > 24
  )
    throw Error('Invalid atmosphere settings')
  const calendar = raw.calendar
    .map(({ start, name, palette }) => {
      if (
        typeof name !== 'string' ||
        !name.trim() ||
        name.length > 48 ||
        !Object.hasOwn(colors, palette) ||
        !/^\d\d-\d\d$/.test(start) ||
        new Date('2001-' + start + 'T00:00Z').toISOString().slice(5, 10) !== start
      )
        throw Error('Check season dates, names and palettes')
      return { start, name: name.trim(), palette }
    })
    .sort((a, b) => a.start.localeCompare(b.start))
  if (new Set(calendar.map((c) => c.start)).size !== calendar.length)
    throw Error('Each season needs a unique start date')
  return { effects: raw.effects, intensity: raw.intensity, calendar }
}
export function classify(months: Month[]): Season[] {
  const temps = months.map((m) => m.temp),
    rain = months.map((m) => m.rain)
  const hi = Math.max(...temps),
    lo = Math.min(...temps),
    range = hi - lo
  const annual = rain.reduce((a, b) => a + b, 0),
    mean = temps.reduce((a, b) => a + b, 0) / 12
  const peak = Math.max(...rain),
    minimum = Math.min(...rain)
  const warmRain = months.reduce((sum, m) => sum + (m.temp >= mean ? m.rain : 0), 0)
  const arid = annual < 20 * mean + (warmRain >= annual * 0.7 ? 280 : warmRain < annual * 0.3 ? 0 : 140)
  const mediterranean =
    lo > -3 &&
    range > 5 &&
    months.some((m) => m.temp > mean && m.rain < 40 && m.rain < peak / 3) &&
    warmRain < annual * 0.4
  const monsoon = peak >= 180 && peak > minimum * 5 && warmRain > annual * 0.65
  return months.map(({ temp, rain, snow }, i) => {
    if (hi < 10) return 'polar'
    if (arid) return 'desert'
    if (mediterranean) return temp >= mean ? 'mediterranean' : 'wet'
    if (monsoon && rain >= annual / 12) return 'monsoon'
    if (lo >= 18) return minimum >= 60 && range < 5 ? 'equatorial' : rain >= annual / 15 ? 'wet' : 'dry'
    if (range < 5) return minimum < peak / 3 ? (rain >= annual / 12 ? 'wet' : 'dry') : 'neutral'
    if (snow > 2 || temp < lo + 0.24 * range) return 'winter'
    if (temp > hi - 0.24 * range) return 'summer'
    return temps[(i + 1) % 12] > temps[(i + 11) % 12] ? 'spring' : 'autumn'
  })
}
export function mix(a: string, b: string, t: number) {
  return (
    '#' +
    [1, 3, 5]
      .map((i) =>
        Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}
export function seasonAt(local: string, months: Month[], custom: Calendar) {
  const year = Number(local.slice(0, 4))
  const schedule = custom.length ? custom : generateCalendar(months)
  const events = [year - 2, year - 1, year, year + 1].flatMap((y) =>
    schedule.map((s) => ({ ...s, time: Date.parse(y + '-' + s.start + 'T00:00Z') })),
  )
  const now = Date.parse(local + 'Z')
  const i = events.findIndex((e) => e.time > now) - 1
  const current = events[i],
    previous = events[i - 1]
  const progress = Math.min(
    1,
    (now - current.time) / Math.min(14 * 86400000, events[i + 1].time - current.time),
  )
  return {
    name: current.name,
    color: mix(colors[previous.palette], colors[current.palette], progress * progress * (3 - 2 * progress)),
  }
}

export function generateCalendar(months: Month[]): Calendar {
  const labels = classify(months)
  const temperatures = months.map((m) => m.temp)
  const high = Math.max(...temperatures)
  const range = high - Math.min(...temperatures)
  const monsoon = labels.includes('monsoon') && Math.min(...temperatures) > 5
  const calendar: Calendar = labels.map((label, i) => {
    const start = String(i + 1).padStart(2, '0') + '-01'
    const entry = (name: string, palette: Season) => ({ start, name, palette })
    const temp = temperatures[i]
    if (label === 'desert' && range > 4)
      return temp > high - range / 2 ? entry('Hot desert', 'desert') : entry('Cool desert', 'dry')
    if (label === 'polar' && range > 4 && temp >= high - range * 0.18) return entry('Polar summer', 'winter')
    if (monsoon && label !== 'monsoon') {
      if (labels[(i + 1) % 12] === 'monsoon') return entry('Pre-monsoon', 'summer')
      if (labels[(i + 11) % 12] === 'monsoon') return entry('Post-monsoon', 'autumn')
      return entry('Dry season', 'dry')
    }
    return entry(label, label)
  })
  const changes = calendar.filter((e, i) => e.name !== calendar[(i + 11) % 12].name)
  return changes.length ? changes : calendar.slice(0, 1)
}
