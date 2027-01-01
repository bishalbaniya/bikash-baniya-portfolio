'use client'

import { useRef, useState } from 'react'
import { RotateCw, Volume2, VolumeX } from 'lucide-react'
import { useBackgroundMusic } from './BackgroundMusicProvider'

export function MusicControl() {
  const music = useBackgroundMusic()
  const button = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  if (!music) return null
  const { isPlaying, isMuted, volume, togglePlay, setVolume, failed } = music
  const audible = isPlaying && !isMuted
  const Icon = failed ? RotateCw : audible ? Volume2 : VolumeX
  const percent = Math.round((isMuted ? 0 : volume) * 100) + '%'
  return (
    <div
      className="music-control"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setOpen(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse' && !event.currentTarget.querySelector(':focus-visible')) setOpen(false)
      }}
      onFocus={(event) => {
        if (event.target.matches(':focus-visible')) setOpen(true)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation()
          button.current?.focus()
          setOpen(false)
        }
      }}
    >
      <button
        ref={button}
        type="button"
        aria-label={failed ? 'Retry background music' : 'Background music'}
        aria-pressed={audible}
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true })
          setOpen(true)
          togglePlay()
        }}
      >
        <Icon size={18} aria-hidden="true" />
      </button>
      {open && (
        <div className="music-panel">
          <input
            aria-label="Music volume"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={isMuted ? 0 : volume}
            onChange={(event) => setVolume(event.target.valueAsNumber)}
            aria-valuetext={percent}
          />
        </div>
      )}
    </div>
  )
}
