import {
  Observer,
  KM_PER_AU,
  Body,
  Equator,
  Horizon,
  MoonPhase,
  Illumination,
  SearchRiseSet,
  SearchAltitude,
  SearchHourAngle,
  HourAngle,
} from 'astronomy-engine'
import type { City } from './climate'
export function localTime(at: Date, timeZone: string) {
  return at
    .toLocaleString('sv-SE', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
    .replace(' ', 'T')
}
export function instant(local: string, zone: string) {
  const clock = Date.parse(local + 'Z')
  let ms = clock
  for (let i = 0; i < 4; i++) ms += clock - Date.parse(localTime(new Date(ms), zone) + 'Z')
  return new Date(ms)
}
const observer = (c: City) => new Observer(c.latitude, c.longitude, c.elevation)
function position(body: Body, at: Date, o: Observer) {
  const { ra, dec, dist } = Equator(body, at, o, true, true)
  const { altitude, azimuth } = Horizon(at, o, ra, dec, 'normal')
  const hourAngle = HourAngle(body, at, o) * 15
  // Map the visible hour-angle range onto a left-to-right arch. Unlike
  // azimuth, hour angle moves steadily even when a body passes overhead.
  const rad = Math.PI / 180
  const latitude = o.latitude * rad
  const declination = dec * rad
  const horizon = -Math.tan(latitude) * Math.tan(declination)
  const halfArc = Math.acos(Math.max(-1, Math.min(1, horizon)))
  const angle = (((hourAngle + 180) % 360) - 180) * rad
  const progress = Math.max(-1, Math.min(1, angle / Math.max(halfArc, 0.01)))
  // Blend into a continuous loop near polar day so midnight has no jump.
  const polar = Math.max(0, Math.min(1, (-horizon - 0.85) / 0.15))
  const horizontal = Math.sin((progress * Math.PI) / 2) * (1 - polar) + Math.sin(angle) * polar
  const peak = Math.max(0.15, Math.cos(latitude - declination))
  const elevation = Math.max(0, Math.min(1, Math.sin(altitude * rad) / peak))
  const x = 50 + 41 * horizontal
  const y = 55 - 37 * elevation
  return { altitude, azimuth, hourAngle, x, y, distanceKm: dist * KM_PER_AU }
}
export function solar(city: City, at: Date) {
  const o = observer(city)
  return position(Body.Sun, at, o)
}
export function lunar(city: City, at: Date, sun: ReturnType<typeof solar>) {
  const o = observer(city),
    moon = position(Body.Moon, at, o)
  const rad = Math.PI / 180,
    a = sun.altitude * rad,
    b = moon.altitude * rad,
    d = (sun.azimuth - moon.azimuth) * rad
  // Bearing of bright limb from local vertical, clockwise on the projected sky.
  const angle =
    Math.atan2(
      Math.cos(a) * Math.sin(d),
      Math.sin(a) * Math.cos(b) - Math.cos(a) * Math.sin(b) * Math.cos(d),
    ) / rad
  return {
    ...moon,
    scale: 384400 / moon.distanceKm,
    angle,
    phase: MoonPhase(at),
    fraction: Illumination(Body.Moon, at).phase_fraction,
  }
}
export function events(c: City, at: Date) {
  const zone = c.timezone,
    day = localTime(at, zone).slice(0, 10),
    start = instant(day + 'T00:00', zone),
    o = observer(c)
  function show(event?: Date) {
    const local = event && localTime(event, zone)
    return local?.startsWith(day) ? local.slice(11) : '—'
  }
  const rise = (body: Body, direction: number) => show(SearchRiseSet(body, o, direction, start, 1.1)?.date)
  const twilight = (direction: number) => show(SearchAltitude(Body.Sun, o, direction, start, 1.1, -6)?.date)
  return {
    dawn: twilight(1),
    sunrise: rise(Body.Sun, 1),
    noon: show(SearchHourAngle(Body.Sun, o, 0, start).time.date),
    sunset: rise(Body.Sun, -1),
    dusk: twilight(-1),
    moonrise: rise(Body.Moon, 1),
    moonset: rise(Body.Moon, -1),
  }
}
