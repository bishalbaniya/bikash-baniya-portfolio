'use client'

import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'
import { Waveform } from './Waveform'

interface PoemAudioPlayerProps {
  audioUrl: string
  title: string
  initialVolume?: number
}

function timestamp(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}

export function PoemAudioPlayer({ audioUrl, title, initialVolume = 1 }: PoemAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [failed, setFailed] = useState(false)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(initialVolume)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    audio.muted = muted || volume === 0
  }, [volume, muted])

  useEffect(() => {
    if (!isPlaying) return
    window.dispatchEvent(new Event('poem-audio-play'))
    return () => {
      window.dispatchEvent(new Event('poem-audio-stop'))
    }
  }, [isPlaying])

  function togglePlay() {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      return
    }
    if (audio.error) audio.load()
    audio.play().catch((error) => {
      if (error.name !== 'AbortError') setFailed(true)
    })
  }

  const silent = muted || volume === 0
  return (
    <div className="recitation">
      <audio
        ref={audioRef}
        src={audioUrl}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlaying={() => {
          setPlaying(true)
          setFailed(false)
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setCurrentTime(0)}
        onError={() => {
          setFailed(true)
          setPlaying(false)
        }}
      />
      <button
        type="button"
        className="voice-play"
        onClick={togglePlay}
        aria-label={(isPlaying ? 'Pause ' : 'Listen to ') + title}
      >
        {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
      </button>
      <div className="voice-seek">
        <Waveform url={audioUrl} progress={duration ? currentTime / duration : 0} />
        <input
          type="range"
          min={0}
          max={duration || 1}
          step={0.1}
          disabled={!duration}
          value={currentTime}
          onChange={(event) => {
            if (audioRef.current) audioRef.current.currentTime = event.target.valueAsNumber
            setCurrentTime(event.target.valueAsNumber)
          }}
          aria-label={title + ' progress'}
          aria-valuetext={timestamp(currentTime) + ' of ' + timestamp(duration)}
        />
      </div>
      <div className="voice-volume">
        <button
          type="button"
          aria-label={silent ? 'Unmute narration' : 'Mute narration'}
          onClick={() => {
            if (volume === 0) setVolume(initialVolume || 1)
            setMuted(!silent)
          }}
        >
          {silent ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
        <input
          type="range"
          aria-label="Narration volume"
          min={0}
          max={1}
          step={0.01}
          value={silent ? 0 : volume}
          aria-valuetext={Math.round((silent ? 0 : volume) * 100) + '%'}
          onChange={(event) => {
            setVolume(event.target.valueAsNumber)
            setMuted(false)
          }}
        />
      </div>
      {failed && <span role="status">Audio unavailable</span>}
    </div>
  )
}
