'use client'
import { useEffect, useId, useRef, type CSSProperties } from 'react'
import { particleDensity } from '@/lib/atmosphere/weather'
import { createSnowfall } from './snow'
import { StarField } from './StarField'
import type { Scene } from '@/lib/atmosphere/compose'
function placement(body: Pick<Scene['sun'], 'x' | 'y'>, opacity: number) {
  return {
    opacity: Number(opacity.toFixed(4)),
    left: body.x.toFixed(3) + '%',
    top: body.y.toFixed(3) + '%',
  }
}
function Particles({ scene }: { scene: Scene }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { weather: w, strength } = scene
  const kind = w?.condition,
    wind = w?.wind ?? 0,
    direction = w?.direction ?? 0,
    density = w ? particleDensity(w) : 0
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas?.getContext('2d')
    if (
      !ctx ||
      !canvas ||
      !kind ||
      !strength ||
      !['snow', 'rain', 'drizzle', 'thunderstorm', 'wind'].includes(kind)
    )
      return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0,
      last = 0
    const dry = kind === 'wind',
      mist = kind === 'drizzle'
    const drift = -Math.sin((direction * Math.PI) / 180) * wind
    const snowfall = kind === 'snow' ? createSnowfall(ctx, wind, drift) : null
    const drops = Array.from({ length: snowfall ? 0 : 240 }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.55 + Math.random() * 0.45,
    }))
    function draw(now: number) {
      if (!canvas || !ctx) return
      frame = requestAnimationFrame(draw)
      if (now - last < 33) return
      const dt = Math.min(60, now - last) / 1000
      last = now
      const width = canvas.clientWidth,
        height = canvas.clientHeight
      if (!width || !height) return
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      ctx.clearRect(0, 0, width, height)
      const capacity = width < 600 ? 105 : 240
      const count = Math.ceil(capacity * Math.sqrt(strength) * density)
      if (snowfall) {
        snowfall(width, height, count, dt)
        return
      }
      ctx.strokeStyle = mist ? '#627e9dae' : '#526e94dc'
      ctx.lineWidth = mist ? 0.85 : 1.35
      ctx.lineCap = 'round'
      ctx.beginPath()
      for (let i = 0; i < count; i++) {
        const p = drops[i]
        const dx = dry ? (drift >= 0 ? 1 : -1) * wind * 3 : drift * 4
        const dy = dry ? 0 : mist ? 152 : 348 + density * 300
        p.x = (p.x + (dt * dx * p.speed) / width + 1) % 1
        p.y = (p.y + (dt * dy * p.speed) / height) % 1
        const x = p.x * width,
          y = p.y * height
        ctx.moveTo(x, y)
        ctx.lineTo(x + dx * (dry ? 0.18 : 0.034 * p.speed), y + dy * 0.034 * p.speed)
      }
      ctx.stroke()
    }
    function resume() {
      cancelAnimationFrame(frame)
      ctx?.clearRect(0, 0, canvas?.width ?? 0, canvas?.height ?? 0)
      if (!document.hidden && !reduced.matches) frame = requestAnimationFrame(draw)
    }
    resume()
    document.addEventListener('visibilitychange', resume)
    reduced.addEventListener('change', resume)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', resume)
      reduced.removeEventListener('change', resume)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
  }, [kind, strength, density, wind, direction])
  return <canvas className="weather-particles" aria-hidden="true" ref={ref} />
}
function Bodies({ scene }: { scene: Scene }) {
  const { moon, sun, moonAlpha, sunAlpha } = scene
  const phaseId = useId()
  // The terminator is a projected semicircle. Its signed radius passes
  // continuously through zero at quarter phase and reverses for gibbous moons.
  const radius = 1 - 2 * moon.fraction
  const terminator = Math.abs(radius).toFixed(5)
  const lit = `M-1 0 A1 1 0 0 1 1 0 A1 ${terminator} 0 0 ${radius > 0 ? 0 : 1} -1 0Z`
  return (
    <>
      {sunAlpha > 0 && <i style={placement(sun, sunAlpha)} />}
      {moonAlpha > 0 && (
        <svg
          className="moon"
          viewBox="-1 -1 2 2"
          style={{
            ...placement(moon, moonAlpha),
            scale: moon.scale.toFixed(4),
          }}
        >
          <defs>
            <clipPath id={phaseId}>
              <path d={lit} transform={`rotate(${moon.angle.toFixed(3)})`} />
            </clipPath>
            <radialGradient id={phaseId + '-rim'}>
              <stop offset="55%" stopColor="#fffae8" stopOpacity="0" />
              <stop offset="100%" stopColor="#433f42" stopOpacity=".3" />
            </radialGradient>
          </defs>
          <circle r="1" fill="#697586" opacity=".14" />
          <g clipPath={`url(#${phaseId})`}>
            <circle r="1" fill="#fff9df" />
            {/* NASA Lunar Reconnaissance Orbiter near-side mosaic, via Wikimedia Commons. */}
            <image href="/lunar-surface.webp" x="-1" y="-1" width="2" height="2" opacity=".36" />
            <circle r="1" fill={`url(#${phaseId}-rim)`} />
          </g>
        </svg>
      )}
    </>
  )
}
export function styleFor(scene?: Scene): CSSProperties {
  if (!scene) return {}
  // Trigonometric calculations can differ in the last decimal between JS engines.
  return Object.fromEntries(
    Object.entries(scene.vars).map(([key, value]) => [
      key,
      typeof value === 'number' ? Number(value.toFixed(5)) : value,
    ]),
  ) as CSSProperties
}

// Fixed seeds keep the horizon and star field identical across server and client renders.
function ridge(layer: number) {
  const points = Array.from({ length: 961 }, (_, i) => {
    const x = i / 960
    const y =
      50 +
      layer * 15 +
      Math.sin(x * 8 + layer * 3) * 13 +
      Math.sin(x * 19 + layer) * 6 +
      Math.sin(x * 39 + layer * 17) * 3 +
      Math.cos(x * 94 + layer) * 1.4 +
      Math.sin(i * 147.4) * 0.65 +
      Math.sin(i * 0.55) * 0.68
    return i + ',' + y.toFixed(2)
  })
  return 'M0 120 L' + points.join(' ') + ' L960 120Z'
}
const hills = [0, 1, 2].map(ridge)
export function Sky({ scene }: { scene?: Scene }) {
  const sky = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function visibility() {
      sky.current?.toggleAttribute('data-paused', document.hidden)
    }
    visibility()
    document.addEventListener('visibilitychange', visibility)
    return () => document.removeEventListener('visibilitychange', visibility)
  }, [])
  return (
    <>
      <div ref={sky} className="sky" aria-hidden="true">
        {scene && (
          <>
            <StarField />
            <Bodies scene={scene} />
          </>
        )}
        <div className="afterglow" />
        <div className="vapor" />
        <div className="vapor far" />
        <svg className="hills" viewBox="0 0 960 120" preserveAspectRatio="none">
          {hills.map((d, i) => (
            <path key={i} d={d} opacity={0.14 + i * 0.1} />
          ))}
        </svg>
        <div className="mist" />
        {scene?.weather?.condition === 'wind' && <Particles scene={scene} />}
      </div>
      {scene?.weather && ['rain', 'drizzle', 'snow', 'thunderstorm'].includes(scene.weather.condition) && (
        <Particles scene={scene} />
      )}
    </>
  )
}
