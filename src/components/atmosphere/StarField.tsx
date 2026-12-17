// A fixed seed keeps the same sky through hydration, navigation and weather updates.
function makeSky() {
  let seed = 41923
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }

  // One path per magnitude keeps the number of SVG elements small.
  function scatter(count: number) {
    return Array.from({ length: count }, () => {
      const x = Math.floor(random() * 1600)
      const y = Math.floor(random() * 710)
      return 'M' + x + ' ' + y + 'h0'
    }).join('')
  }

  return [
    { points: scatter(285), size: 0.85, brightness: 0.5, color: '#e1e8f5' },
    { points: scatter(131), size: 1.25, brightness: 0.7, color: '#f5f5f2' },
    { points: scatter(48), size: 1.7, brightness: 0.8, color: '#fff1dd' },
    { points: scatter(26), size: 2.25, brightness: 0.94, color: '#edf5ff' },
    { points: scatter(10), size: 2.9, brightness: 1, color: '#fff9eb' },
  ]
}

const sky = makeSky()

export function StarField() {
  return (
    <svg
      className="stars"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMin slice"
      strokeLinecap="round"
      fill="none"
    >
      {sky.map(({ points, size, brightness, color }) => (
        <g key={size} stroke={color} opacity={brightness}>
          {size > 2 && (
            <path d={points} vectorEffect="non-scaling-stroke" strokeWidth={size * 3.2} opacity=".08" />
          )}
          <path d={points} vectorEffect="non-scaling-stroke" strokeWidth={size} />
        </g>
      ))}
    </svg>
  )
}
