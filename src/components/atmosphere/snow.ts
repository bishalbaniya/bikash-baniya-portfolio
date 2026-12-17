const turn = Math.PI * 2

function flake() {
  const depth = Math.random() ** 1.7
  return {
    x: Math.random(),
    y: Math.random(),
    depth,
    radius: (0.75 + depth * 3.6) * (0.7 + Math.random() * 0.6),
    fall: (16 + 52 * depth) * (0.7 + Math.random() * 0.65),
    phase: Math.random() * turn,
    frequency: 0.62 + Math.random() * 1.7,
    sway: 5 + Math.random() * 17,
    opacity: 0.42 + Math.random() * 0.55,
  }
}

export function createSnowfall(ctx: CanvasRenderingContext2D, wind: number, drift: number) {
  const flakes = Array.from({ length: 240 }, flake)
  // Soft edges on the nearest flakes suggest a shallow depth of field.
  const soft = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
  soft.addColorStop(0, '#ffffff')
  soft.addColorStop(0.46, '#ffffffbd')
  soft.addColorStop(1, '#edf5ff00')
  let time = 0

  return (width: number, height: number, count: number, dt: number) => {
    time += dt
    ctx.save()
    for (let i = 0; i < count; i++) {
      const f = flakes[i]
      // Broad gusts cross the scene while each flake tumbles at its own rate.
      const gust = Math.sin(time * 0.78 + f.y * 5) + 0.55 * Math.sin(time * 1.39 - f.x * 8)
      const phase = time * f.frequency + f.phase
      const breeze = drift * 2.5 + gust * (5 + wind * 0.38)
      const dx = breeze * (0.36 + f.depth) + f.sway * Math.sin(phase)
      const dy = f.fall * (1 + 0.17 * Math.cos(phase * 1.63))
      f.x += (dx * dt) / width
      f.y += (dy * dt) / height
      if (f.y > 1.02) {
        flakes[i] = { ...flake(), y: -0.02 }
        continue
      }
      if (f.x < -0.02) f.x += 1.04
      if (f.x > 1.02) f.x -= 1.04

      const tilt = Math.cos(phase * 1.24)
      ctx.globalAlpha = f.opacity * (0.86 + tilt * 0.14)
      ctx.setTransform(f.radius, 0, 0, f.radius, f.x * width, f.y * height)
      ctx.fillStyle = f.depth > 0.67 ? soft : '#fff'
      ctx.beginPath()
      ctx.ellipse(0, 0, 1, 0.72 + 0.22 * tilt, phase, 0, turn)
      ctx.fill()
    }
    ctx.restore()
  }
}
