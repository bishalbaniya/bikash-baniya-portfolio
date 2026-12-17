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
  return { condition, temp, cloud, precip, snow, humidity, visibility, wind, direction, time: time * 1000 }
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
