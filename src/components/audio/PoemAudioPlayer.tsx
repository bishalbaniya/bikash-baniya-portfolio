'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, RotateCcw } from 'lucide-react'

interface PoemAudioPlayerProps {
  audioUrl: string
  title?: string
  className?: string
}

export function PoemAudioPlayer({ audioUrl, title, className = '' }: PoemAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
      window.dispatchEvent(new CustomEvent('poem-audio-stop'))
    }

    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      window.dispatchEvent(new CustomEvent('poem-audio-stop'))
    } else {
      audio.play().then(() => {
        setIsPlaying(true)
        window.dispatchEvent(new CustomEvent('poem-audio-play'))
      }).catch(() => {
        setIsPlaying(false)
      })
    }
  }

  const restart = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    setCurrentTime(0)
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return
    const newTime = Number(e.target.value)
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  return (
    <div className={`rounded-xl border border-accent/30 bg-background-elevated p-4 shadow-soft max-w-md ${className}`}>
      <audio ref={audioRef} src={audioUrl} preload="metadata" />

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-background hover:bg-accent-light transition-colors shadow-sm cursor-pointer"
          aria-label={isPlaying ? 'Pause poem recitation' : 'Play poem recitation'}
        >
          {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
        </button>

        <div className="flex-1 space-y-1.5 min-w-0">
          <div className="flex items-center justify-between text-[11px] font-sans">
            <span className="font-medium text-foreground truncate flex items-center gap-1.5">
              <Volume2 className="h-3 w-3 text-accent shrink-0" />
              <span>{title ? `Recitation · ${title}` : 'Voice Recitation'}</span>
            </span>
            <span className="text-foreground-muted shrink-0 tabular-nums">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {/* Timeline progress bar */}
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="h-1 w-full cursor-pointer appearance-none rounded-full bg-border accent-accent"
            aria-label="Audio playback progress"
          />
        </div>

        <button
          type="button"
          onClick={restart}
          className="p-2 text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
          aria-label="Restart recitation"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {isPlaying && (
        <div className="mt-2.5 pt-2 border-t border-border/40 flex items-center justify-center gap-1.5 text-[10px] text-accent font-sans font-medium uppercase tracking-wider animate-pulse">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>Listening to recitation</span>
        </div>
      )}
    </div>
  )
}
