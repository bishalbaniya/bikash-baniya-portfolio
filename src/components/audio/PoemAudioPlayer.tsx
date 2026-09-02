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
    <div className={`flex items-center gap-3 ${className}`}>
      <audio ref={audioRef} src={audioUrl} preload="metadata" />

      {/* Play/Pause Button */}
      <button
        type="button"
        onClick={togglePlay}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-poetry-accent/30 text-poetry-accent hover:bg-poetry-accent hover:text-poetry-bg transition-colors cursor-pointer"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? <Pause className="h-3 w-3 fill-current" /> : <Play className="h-3 w-3 fill-current ml-0.5" />}
      </button>

      <div className="flex flex-col flex-1 gap-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-sans font-medium uppercase tracking-widest text-poetry-muted">
            {isPlaying ? 'Listening...' : 'Listen'}
          </span>
          <span className="text-[10px] font-sans text-poetry-muted tabular-nums">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        {/* Minimal Timeline */}
        <input
          type="range"
          min={0}
          max={duration || 100}
          value={currentTime}
          onChange={handleSeek}
          className="h-[2px] w-full cursor-pointer appearance-none rounded-full bg-poetry-border accent-poetry-accent hover:h-1 transition-all"
          aria-label="Progress"
        />
      </div>
    </div>
  )
}
