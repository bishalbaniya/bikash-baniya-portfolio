'use client'

import { useRef } from 'react'
import { Music, VolumeX, Volume2, Play, Pause, RotateCw } from 'lucide-react'
import { useBackgroundMusic } from './BackgroundMusicProvider'

export function MusicControl() {
  const music = useBackgroundMusic()
  const summary = useRef<HTMLElement>(null)
  if (!music) return null
  const { isPlaying, isMuted, volume, togglePlay, toggleMute, setVolume, failed } = music
  const Icon = isMuted ? VolumeX : isPlaying ? Volume2 : Music
  const PlayIcon = failed ? RotateCw : isPlaying ? Pause : Play
  const MuteIcon = isMuted ? VolumeX : Volume2
  const playLabel = failed ? 'Retry music' : isPlaying ? 'Pause music' : 'Play music'
  const muteLabel = isMuted ? 'Unmute music' : 'Mute music'
  return (
    <details
      className="music-control"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation()
          event.currentTarget.open = false
          summary.current?.focus()
        }
      }}
    >
      <summary ref={summary} aria-label="Background music" title="Background music">
        <Icon size={18} aria-hidden="true" />
      </summary>
      <div className="music-panel">
        <button type="button" onClick={togglePlay} aria-label={playLabel} title={playLabel}>
          <PlayIcon size={16} aria-hidden="true" />
        </button>
        <input
          aria-label="Music volume"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={isMuted ? 0 : volume}
          onChange={(event) => setVolume(event.target.valueAsNumber)}
          aria-valuetext={Math.round((isMuted ? 0 : volume) * 100) + '%'}
        />
        <button type="button" onClick={toggleMute} aria-label={muteLabel} title={muteLabel}>
          <MuteIcon size={17} aria-hidden="true" />
        </button>
        {failed && <span role="status">Music unavailable</span>}
      </div>
    </details>
  )
}
