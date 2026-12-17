import {
  Observer,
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
  const { ra, dec } = Equator(body, at, o, true, true)
  const { altitude, azimuth } = Horizon(at, o, ra, dec, 'normal')
  return { altitude, azimuth }
}
export function solar(city: City, at: Date) {
  const o = observer(city)
  return { ...position(Body.Sun, at, o), hourAngle: HourAngle(Body.Sun, at, o) * 15 }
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
  return { ...moon, angle, phase: MoonPhase(at), fraction: Illumination(Body.Moon, at).phase_fraction }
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
