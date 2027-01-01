import { type City, type Month, type Config, seasonAt, mix } from './climate'
import { solar, lunar, localTime } from './sky'
import { type Weather, usable } from './weather'
export type Environment = {
  city: City
  months: Month[]
  automatic?: Config['calendar']
  settings: Config
  weather: Weather | null
}
const clamp = (n: number) => Math.max(0, Math.min(1, n))
const rad = Math.PI / 180
export function compose(env: Environment, at: Date, previewPhase?: number) {
  const { city, months, settings } = env
  const season = seasonAt(
    localTime(at, city.timezone),
    months,
    settings.calendar.length ? settings.calendar : (env.automatic ?? []),
  )
  const sun = solar(city, at),
    moon = lunar(city, at, sun)
  if (previewPhase !== undefined) {
    // A Studio phase selection must be visible even during local moonset.
    moon.x = 78
    moon.y = 22
    moon.altitude = 45
    moon.phase = previewPhase
    moon.fraction = (1 - Math.cos(previewPhase * rad)) / 2
    moon.angle = previewPhase < 180 ? 90 : -90
  }
  const height = sun.altitude
  const afternoon = (1 + Math.sin(sun.hourAngle * rad)) / 2
  const day = clamp((height + 9) / 13)
  const noon = clamp(height / 48)
  const lowSun = clamp(1 - Math.abs(height - 3) / 20)
  const gold = mix('#ffdbaf', '#efa47e', afternoon)
  const rose = mix('#e6c3cf', '#ca8499', afternoon)
  const zenith = mix(
    mix('#08090c', '#675f87', clamp((height + 17) / 12)),
    mix('#b9ccd9', '#95bfda', noon),
    clamp((height + 5) / 17),
  )
  const horizon = mix(
    mix('#222329', rose, clamp((height + 15) / 12)),
    mix(gold, mix(season.color, '#fffbee', 0.28 + noon * 0.16), clamp(height / 24)),
    clamp((height + 4) / 6),
  )
  // Suppress the near-new disk and halo, then fade in the first thin crescent.
  const crescent = clamp((moon.fraction - 0.02) / 0.02)
  const moonlight = crescent * moon.fraction * clamp(moon.altitude / 30) * (1 - day)
  const observation = usable(env.weather, at.getTime())
  const w = settings.effects ? observation : null
  const strength = w ? settings.intensity : 0
  const clouds = (w?.cloud ?? 0) / 100
  const storm = w?.condition === 'thunderstorm'
  const snow = w?.condition === 'snow'
  const fog = w
    ? Math.max(w.condition === 'fog' ? 0.95 : 0, (clamp(1 - w.visibility / 8000) * w.humidity) / 100)
    : 0
  const opacity = clamp(1 - Math.max(clouds ** 2, fog, storm ? 1 : 0))
  const haze = Math.min(1, strength * 1.8) * Math.max(clouds * 0.88, fog, storm ? 1 : 0)
  const night = mix('#101113', '#686b70', moonlight * 0.21 * opacity)
  const paper = mix(season.color, '#fffdf6', 0.32 + noon * 0.18)
  const base = mix(night, mix(paper, horizon, 0.36 * (1 - clamp(height / 18))), day)
  const overcast = mix('#1b1c20', storm ? '#a2afbe' : snow ? '#ecf6ff' : '#d6dfe2', day)
  const background = mix(base, overcast, haze * 0.82)
  const sky = mix(
    zenith,
    mix('#0c0d10', storm ? '#445267' : snow ? '#718eab' : fog > 0.7 ? '#c7cfd1' : '#849bad', day),
    haze,
  )
  const luminance = [1, 3, 5].reduce(
    (sum, i, j) =>
      sum +
      [0.2126, 0.7152, 0.0722][j] * ((parseInt(background.slice(i, i + 2), 16) / 255 + 0.055) / 1.055) ** 2.4,
    0,
  )
  const dark = luminance < 0.179
  const middle = luminance > 0.055 && luminance < 0.57
  const ink = dark ? '#ffffff' : '#000000'
  const foreground = middle ? ink : dark ? '#f8f5ef' : '#22241f'
  const vars = {
    '--background': background,
    '--portrait-light': 0.76 + day * 0.25 + moonlight * 0.06 - haze * 0.055,
    '--portrait-warmth': lowSun * day * (1 - haze) * 0.24,
    '--portrait-saturation': 0.81 + day * 0.14 - haze * 0.1,
    '--portrait-tint': mix('#bbb9c1', '#ffd599', day),
    '--portrait-tint-opacity': (1 - day) * 0.21 + lowSun * day * 0.08,
    '--horizon-glow': lowSun * day * opacity * 0.45,
    '--sun-x': sun.x.toFixed(3) + '%',
    '--veil': Math.max(0.38, haze * 0.85, middle ? 0.96 : 0),
    '--surface': mix(background, dark ? '#000000' : '#ffffff', 0.18),
    '--foreground': foreground,
    '--foreground-muted': middle ? ink : dark ? '#d6d4d1' : '#434744',
    '--accent': middle ? ink : dark ? '#f2ceb0' : '#713f2c',
    '--border': mix(background, foreground, 0.25),

    '--cloud-opacity': Math.min(1, clouds * strength * 2),
    '--cloud-period': 2250 / (12 + (w?.wind ?? 0)) + 's',
    '--particle-opacity': Math.min(1, strength * 1.7),
    '--sky-top': sky,
    '--sky-bottom': mix(horizon, overcast, haze),
    '--mist': fog * strength * 1.6,
    '--mist-color': mix('#4e5055', '#ecf1f4', day),
    '--stars': clamp((-height - 5) / 10) * opacity * (1 - moonlight * 0.55),
    '--ridge': mix(mix('#121315', '#405a63', day), season.color, day * 0.17),
    '--cloud-color': mix(
      '#45474b',
      storm ? '#35475f' : snow ? '#ecf3fb' : w?.condition === 'rain' ? '#798b9f' : '#ffffff',
      day,
    ),
    '--sun-glow': mix(gold, '#fffadc', clamp(height / 20)),
    '--sky-strength': 1 - 0.74 * clamp(1 - Math.abs(luminance - 0.18) / 0.13),
    '--wind-direction': w && w.direction < 180 ? 'alternate-reverse' : 'alternate',
    '--image-shadow': Math.round(((sun.x - 50) / 41) * 17) + 'px',
    '--ink-scheme': dark ? 'dark' : 'light',
  }
  return {
    vars,
    twilight: middle,
    season,
    sun,
    moon,
    observation,
    weather: w,
    stale: !!observation && at.getTime() - observation.time > 1800000,
    strength,
    sunAlpha: opacity * clamp(height / 2),
    moonAlpha: previewPhase === undefined
      ? opacity * clamp(moon.altitude / 6) * crescent * (1 - day * 0.69)
      : crescent,
  }
}
export type Scene = ReturnType<typeof compose>
