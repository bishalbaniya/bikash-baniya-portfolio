'use client'
import { useEffect, useState } from 'react'
import { colors, config, defaults, type Config, type City, type Season } from '@/lib/atmosphere/climate'
import { type Environment, compose } from '@/lib/atmosphere/compose'
import { events, localTime, instant } from '@/lib/atmosphere/sky'
import { conditions, type Condition } from '@/lib/atmosphere/weather'
import { HomeHero } from '@/components/home/HomeHero'
import type { Profile } from '@/lib/types/database'
import { Sky, styleFor } from '@/components/atmosphere/Sky'
import { useProtection } from '@/components/admin/Editing'
import { cities, save, selectCity, refresh } from './actions'

const palettes = Object.keys(colors).map((p) => <option key={p}>{p}</option>)
const six: Config['calendar'] = [
  { name: 'वसन्त', start: '03-15', palette: 'spring' },
  { name: 'ग्रीष्म', start: '05-15', palette: 'summer' },
  { name: 'वर्षा', start: '07-15', palette: 'monsoon' },
  { name: 'शरद', start: '09-15', palette: 'autumn' },
  { name: 'हेमन्त', start: '11-15', palette: 'dry' },
  { name: 'शिशिर', start: '01-15', palette: 'winter' },
]
function simulation(condition: Condition, time: number, amount: number) {
  return {
    condition,
    time,
    wind: condition === 'wind' ? 52 : 12,
    direction: 245,
    humidity: 80,
    visibility: condition === 'fog' ? 400 : 20000,
    cloud: condition === 'clear' ? 0 : condition === 'wind' ? 25 : 90,
    snow: condition === 'snow' ? amount : 0,
    precip: condition === 'rain' || condition === 'thunderstorm' || condition === 'drizzle' ? amount : 0,
    temp: 0,
  }
}
export function Studio({
  initial,
  timestamp,
  portrait,
}: {
  portrait: Profile['profile_image']
  initial: Environment | null
  timestamp: number
}) {
  const [env, change] = useState(initial),
    [options, set] = useState(initial?.settings ?? defaults)
  const [dirty, mark] = useState(false),
    [busy, wait] = useState(false),
    [status, tell] = useState('')
  const [q, query] = useState(''),
    [results, list] = useState<City[]>([])
  const [time, tick] = useState(timestamp),
    [date, simulate] = useState(''),
    [season, palette] = useState(''),
    [phase, setPhase] = useState(''),
    [weather, condition] = useState(''),
    [amount, setAmount] = useState(0.4),
    [mobile, resize] = useState(false)
  useProtection(dirty)
  useEffect(() => {
    const timer = setInterval(() => tick(new Date().getTime()), 30000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    if (!env) return
    const timer = setInterval(async () => {
      if (document.hidden) return
      try {
        const next = await selectCity(env.city.id)
        change((current) => (current?.city.id === next.city.id ? next : current))
      } catch {
        tell('Unable to refresh weather.')
      }
    }, 180000)
    return () => clearInterval(timer)
  }, [env])
  function update(next: Partial<Config>) {
    mark(true)
    set({ ...options, ...next })
    tell('')
  }
  async function run(task: () => Promise<void>) {
    wait(true)
    tell('Working…')
    try {
      await task()
      tick(new Date().getTime())
    } catch {
      tell('Could not complete the request. Check the connection and settings, then retry.')
    } finally {
      wait(false)
    }
  }
  const city = env?.city
  let valid: Config | undefined
  try {
    valid = config(options)
  } catch {}
  const actual = new Date(time)
  const at = city && date ? instant(date, city.timezone) : actual
  const scene =
    env && valid
      ? compose(
          {
            ...env,
            settings: {
              ...valid,
              calendar: season
                ? [{ start: '01-01', name: season, palette: season as Season }]
                : valid.calendar,
            },
            weather: weather
              ? simulation(weather as Condition, +at, amount)
              : env.weather && time - env.weather.time < 5400000
                ? { ...env.weather, time: +at }
                : null,
          },
          at,
          phase ? Number(phase) : undefined,
        )
      : null
  const current = env
    ? compose({ ...env, settings: { ...(valid ?? defaults), effects: true } }, actual)
    : null
  function persist(publish: boolean) {
    if (!city || !valid) return
    run(async () => {
      const next = await save(city.id, valid, publish)
      change(next)
      set(next.settings)
      if (publish) {
        condition('')
        simulate('')
        setPhase('')
        palette('')
      }
      mark(false)
      tell(publish ? 'Published using real local conditions.' : 'Draft saved. The live site is unchanged.')
    })
  }
  return (
    <div className="editor">
      <h1>Atmosphere</h1>
      <form
        className="tools"
        onSubmit={(e) => {
          e.preventDefault()
          run(async () => {
            const rows = await cities(q)
            list(rows)
            tell(rows.length ? 'Choose the region and country.' : 'No matching cities.')
          })
        }}
      >
        <input
          type="search"
          aria-label="City"
          placeholder="Search worldwide cities"
          value={q}
          minLength={2}
          required
          onChange={(e) => query(e.target.value)}
        />
        <button disabled={busy}>Search</button>
      </form>
      {results.length > 0 && (
        <div className="max-h-60 overflow-auto">
          {results.map((c) => (
            <button
              disabled={busy}
              className="record w-full text-left"
              key={c.id}
              onClick={() =>
                run(async () => {
                  const next = await selectCity(c.id)
                  change(next)
                  if (env?.city.id !== next.city.id) set(defaults)
                  palette('')
                  condition('')
                  mark(true)
                  list([])
                  setPhase('')
                  simulate('')
                  tell('Location selected. Save as draft or publish.')
                })
              }
            >
              {[c.name, c.region, c.country].filter(Boolean).join(', ')} <small>{c.timezone}</small>
            </button>
          ))}
        </div>
      )}
      {env && city && current && (
        <>
          <section>
            <h2>{[city.name, city.region, city.country].filter(Boolean).join(', ')}</h2>
            <p>
              {city.latitude}°, {city.longitude}° · {city.elevation} m · {city.timezone}
            </p>
            <p>
              {localTime(actual, city.timezone).replace('T', ' ')} ·{' '}
              {current.weather
                ? current.weather.condition +
                  ' ' +
                  current.weather.temp +
                  ' °C' +
                  (current.stale ? ' (stale)' : '')
                : 'Weather unavailable'}{' '}
              · {current.season.name} · Moon {Math.round(current.moon.fraction * 100)}% lit (
              {current.moon.phase < 180 ? 'waxing' : 'waning'})
            </p>
            <details>
              <summary>Local sky and weather</summary>
              <dl className="flex gap-5 flex-wrap">
                {Object.entries(events(city, actual)).map(([name, value]) => (
                  <div key={name}>
                    <dt className="capitalize">{name}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <button
                className="secondary"
                disabled={busy}
                onClick={() =>
                  run(async () => {
                    const next = await refresh(city.id)
                    change(next)
                    tell(
                      next.weather
                        ? 'Showing the latest available observation.'
                        : 'Weather unavailable. Try again later.',
                    )
                  })
                }
              >
                Refresh weather
              </button>
            </details>
          </section>
          {scene && (
            <div className="sample" inert style={{ ...styleFor(scene), maxWidth: mobile ? 360 : '100%' }}>
              <Sky scene={scene} />
              <HomeHero profile={{ profile_image: portrait, full_name: 'Bikash Baniya' }} />
              <span>
                {localTime(at, city.timezone).replace('T', ' ')} · {scene.season.name}
              </span>
            </div>
          )}
          <details>
            <summary>Simulate conditions · preview only</summary>
            <div className="tools">
              <input
                aria-label="Simulate local date and time"
                type="datetime-local"
                value={date}
                onChange={(e) => simulate(e.target.value)}
              />
              <select aria-label="Simulated season" value={season} onChange={(e) => palette(e.target.value)}>
                <option value="">Calendar</option>
                {palettes}
              </select>
              <select
                aria-label="Simulated weather"
                value={weather}
                onChange={(e) => {
                  condition(e.target.value)
                  setAmount(0.4)
                }}
              >
                <option value="">Current weather</option>
                {conditions.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              {['rain', 'drizzle', 'snow', 'thunderstorm'].includes(weather) && (
                <label>
                  {weather === 'snow' ? 'Snowfall' : 'Precipitation'} · {amount} {weather === 'snow' ? 'cm' : 'mm'} per 15 min
                  <input
                    type="range"
                    min={0.01}
                    max={weather === 'snow' ? 1.5 : 4}
                    step={0.01}
                    value={amount}
                    onChange={(event) => setAmount(event.target.valueAsNumber)}
                  />
                </label>
              )}
              <select
                aria-label="Simulated lunar phase"
                value={phase}
                onChange={(e) => setPhase(e.target.value)}
              >
                <option value="">Actual moon</option>
                <option value="0">New moon</option>
                <option value="45">Waxing crescent</option>
                <option value="90">First quarter</option>
                <option value="135">Waxing gibbous</option>
                <option value="180">Full moon</option>
                <option value="225">Waning gibbous</option>
                <option value="270">Last quarter</option>
                <option value="315">Waning crescent</option>
              </select>
              <button
                className="secondary"
                onClick={() => {
                  setPhase('')
                  simulate('')
                  palette('')
                  condition('')
                }}
              >
                Reset
              </button>
            </div>
            <div className="tools">
              {['Desktop', 'Mobile'].map((label, i) => (
                <button key={label} className={mobile === !!i ? '' : 'secondary'} onClick={() => resize(!!i)}>
                  {label}
                </button>
              ))}
            </div>
          </details>
          <details>
            <summary>Seasonal calendar and effects</summary>
            <fieldset disabled={busy}>
              <legend>Seasonal calendar</legend>
              <select
                aria-label="Calendar"
                value={options.calendar.length ? 'custom' : 'automatic'}
                onChange={(e) =>
                  update({ calendar: e.target.value === 'custom' ? (env.automatic ?? six) : [] })
                }
              >
                <option value="automatic">Automatic · 2015–2024 climate</option>
                <option value="custom">Custom calendar</option>
              </select>
              <button className="secondary" onClick={() => update({ calendar: six })}>
                Use six Nepali seasons
              </button>
              {options.calendar.map((s, i) => {
                const patch = (next: Partial<typeof s>) =>
                  update({
                    calendar: options.calendar.map((item, j) => (i === j ? { ...s, ...next } : item)),
                  })
                return (
                  <div className="tools" key={i}>
                    <input
                      aria-label="Season name"
                      value={s.name}
                      onChange={(e) => patch({ name: e.target.value })}
                    />
                    <input
                      aria-label="Start month and day"
                      placeholder="MM-DD"
                      value={s.start}
                      onChange={(e) => patch({ start: e.target.value })}
                    />
                    <select
                      aria-label="Palette"
                      value={s.palette}
                      onChange={(e) => patch({ palette: e.target.value as Season })}
                    >
                      {palettes}
                    </select>
                    <button
                      className="secondary"
                      onClick={() => update({ calendar: options.calendar.filter((_, j) => i !== j) })}
                    >
                      Remove
                    </button>
                  </div>
                )
              })}
              {!!options.calendar.length && (
                <button
                  className="secondary"
                  onClick={() =>
                    update({ calendar: [...options.calendar, { name: '', start: '', palette: 'spring' }] })
                  }
                >
                  Add season
                </button>
              )}
              {!valid && <p role="alert">Use unique MM-DD dates and a name for every season.</p>}
              <label>
                Weather effects
                <input
                  type="checkbox"
                  checked={options.effects}
                  onChange={(e) => update({ effects: e.target.checked })}
                />
              </label>
              <label>
                Intensity · {Math.round(options.intensity * 100)}%
                <input
                  type="range"
                  min="0"
                  max="1"
                  step=".05"
                  value={options.intensity}
                  onChange={(e) => update({ intensity: e.target.valueAsNumber })}
                />
              </label>
            </fieldset>
          </details>
        </>
      )}
      <div className="actions">
        <button className="secondary" disabled={busy || !valid || !city} onClick={() => persist(false)}>
          Save draft
        </button>
        <button disabled={busy || !valid || !city} onClick={() => persist(true)}>
          Publish
        </button>
        <span role="status">{status}</span>
      </div>
      <small>
        Geocoding by <a href="https://www.geonames.org/">GeoNames</a> via{' '}
        <a href="https://open-meteo.com/">Open-Meteo</a>. Weather and climate adapted under{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
      </small>
    </div>
  )
}
