import { useEffect, useState } from 'react'

async function readPeaks(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw Error('Waveform unavailable')
  const bytes = await response.arrayBuffer()
  const context = new OfflineAudioContext(1, 1, 11025)
  const audio = await context.decodeAudioData(bytes)
  const samples = audio.getChannelData(0)
  const count = 88
  const peaks = Array.from({ length: count }, (_, index) => {
    const start = Math.floor((index * samples.length) / count)
    const end = Math.floor(((index + 1) * samples.length) / count)
    let energy = 0
    for (let i = start; i < end; i++) energy += samples[i] ** 2
    return Math.sqrt(energy / Math.max(1, end - start))
  })
  const max = Math.max(0.001, ...peaks)
  return peaks.map((peak) => 12 + 88 * Math.sqrt(peak / max))
}

export function Waveform({ url, progress }: { url: string; progress: number }) {
  const [peaks, setPeaks] = useState<number[]>([])
  useEffect(() => {
    const controller = new AbortController()
    readPeaks(url, controller.signal)
      .then((values) => {
        if (!controller.signal.aborted) setPeaks(values)
      })
      .catch(() => {
        // Cross-origin files can still play and seek with a plain progress bar.
      })
    return () => controller.abort()
  }, [url])

  return (
    <span className="waveform" aria-hidden="true">
      {peaks.length ? (
        peaks.map((height, index) => (
          <i key={index} style={{ height: height + '%', opacity: index < progress * peaks.length ? 1 : 0.35 }} />
        ))
      ) : (
        <span className="wave-track"><i style={{ width: progress * 100 + '%' }} /></span>
      )}
    </span>
  )
}
