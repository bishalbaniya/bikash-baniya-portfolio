'use client'
import { useEffect, useState, type ReactNode } from 'react'
import { compose, type Environment } from '@/lib/atmosphere/compose'
import { Header } from '../layout/Header'

import { Sky, styleFor } from './Sky'
export function Atmosphere({
  initial,
  now,
  fetchedAt,
  children,
}: {
  initial: Environment | null
  now: number
  fetchedAt: string | null
  children: ReactNode
}) {
  const [env, setEnv] = useState(initial)
  const [time, setTime] = useState(now)
  useEffect(() => {
    let refreshed = initial && (!fetchedAt || Date.now() - Date.parse(fetchedAt) >= 720000) ? 0 : Date.now(),
      active = true
    async function tick() {
      if (document.hidden) return
      setTime(Date.now())
      if (Date.now() - refreshed < 180000) return
      refreshed = Date.now()
      try {
        const res = await fetch('/api/atmosphere', { signal: AbortSignal.timeout(15000) })
        if (res.ok) {
          const data = await res.json()
          if (active) setEnv(data)
        }
      } catch {
        /* Keep the last city. Composition expires weather independently. */
      }
    }
    if (!refreshed) void tick()
    const timer = setInterval(tick, 60000)
    document.addEventListener('visibilitychange', tick)
    return () => {
      active = false
      clearInterval(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [initial, fetchedAt])
  const scene = env ? compose(env, new Date(time)) : undefined
  const clock = env
    ? [
        env.city.name,
        new Intl.DateTimeFormat('en-GB', {
          timeZone: env.city.timezone,
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
        }).format(time),
        scene?.observation && !scene.stale
          ? Math.round(scene.observation.temp) + '°C ' + scene.observation.condition
          : '',
      ]
        .filter(Boolean)
        .join(' · ')
    : undefined
  return (
    <div className="literary" data-twilight={scene?.twilight || undefined} style={styleFor(scene)}>
      <Sky scene={scene} />
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header clock={clock} />
      {children}
    </div>
  )
}
