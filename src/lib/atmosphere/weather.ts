export const conditions = [
  'clear',
  'clouds',
  'drizzle',
  'rain',
  'snow',
  'fog',
  'thunderstorm',
  'wind',
] as const
export type Condition = (typeof conditions)[number]
export type Weather = {
  condition: Condition
  code?: number
  interval?: number
  temp: number
  cloud: number
  precip: number
  snow: number
  humidity: number
  visibility: number
  wind: number
  direction: number
  time: number
}
export function normalize(d: Record<string, number>): Weather {
  const {
    weather_code: code,
    temperature_2m: temp,
    cloud_cover: cloud,
    precipitation: precip,
    snowfall: snow,
    relative_humidity_2m: humidity,
    visibility,
    wind_speed_10m: wind,
    wind_direction_10m: direction,
    time,
  } = d
  if (
    ![code, temp, cloud, precip, snow, humidity, visibility, wind, direction, time].every(Number.isFinite) ||
    cloud < 0 ||
    cloud > 100 ||
    precip < 0 ||
    snow < 0 ||
    humidity < 0 ||
    humidity > 100 ||
    visibility < 0 ||
    wind < 0 ||
    direction < 0 ||
    direction > 360 ||
    code < 0 ||
    code > 99
  )
    throw Error('Incomplete weather')
  const condition =
    code >= 95
      ? 'thunderstorm'
      : snow > 0 || (code >= 71 && code <= 77) || code === 85 || code === 86
        ? 'snow'
        : code >= 51 && code <= 57
          ? 'drizzle'
          : precip > 0 || code >= 61
            ? 'rain'
            : visibility < 1000 || code === 45 || code === 48
              ? 'fog'
              : wind >= 35
                ? 'wind'
                : cloud > 35 || code >= 2
                  ? 'clouds'
                  : 'clear'
  return {
    condition,
    code,
    temp,
    cloud,
    precip,
    snow,
    humidity,
    visibility,
    wind,
    direction,
    time: time * 1000,
    interval: Number.isFinite(d.interval) && d.interval > 0 ? d.interval : 900,
  }
}
export function usable(w: Weather | null, now: number) {
  if (
    !w ||
    !conditions.includes(w.condition) ||
    ![w.time, w.temp, w.cloud, w.precip, w.snow, w.humidity, w.visibility, w.wind, w.direction].every(
      Number.isFinite,
    )
  )
    return null
  return now - w.time < 90 * 60000 && w.time <= now + 900000 ? w : null
}

// Open-Meteo reports snow depth in cm and total precipitation in mm per interval.
// Use one measurement per effect, with WMO severity for amounts rounded to zero.
export function particleDensity(weather: Weather) {
  const { condition, code, precip, snow, wind } = weather
  const hourly = 3600 / (weather.interval || 900)
  if (condition === 'wind') return Math.min(1, wind / 90)
  if (condition === 'snow') {
    if (snow > 0) return 1 - Math.exp(-snow * hourly / 1.5)
    if (code === 75 || code === 86) return 0.9
    return code === 73 ? 0.45 : 0.08
  }
  if (condition === 'drizzle') return Math.min(0.42, 0.05 + precip * hourly * 0.3)
  if (condition === 'rain' || condition === 'thunderstorm') {
    if (precip > 0) return 1 - Math.exp(-precip * hourly / 5)
    if (code === 65 || code === 82 || condition === 'thunderstorm') return 0.85
    return code === 63 || code === 81 ? 0.4 : 0.08
  }
  return 0
}
