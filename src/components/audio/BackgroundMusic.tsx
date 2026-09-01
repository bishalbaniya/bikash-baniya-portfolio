'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Music, VolumeX, Volume2 } from 'lucide-react'

interface BackgroundMusicProps {
  audioSrc?: string
  trackTitle?: string
}

export function BackgroundMusic({
  audioSrc = '/audio/ambient-calm.mp3',
  trackTitle = 'Quiet Journey Ambient',
}: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const volume = 0.4
  const [hasError, setHasError] = useState(false)

  // Coordinate volume ducking with PoemAudioPlayer
  useEffect(() => {
    const handlePoemPlay = () => {
      const audio = audioRef.current
      if (audio && isPlaying) {
        // Duck volume down to 15%
        audio.volume = Math.max(0.08, volume * 0.3)
      }
    }

    const handlePoemStop = () => {
      const audio = audioRef.current
      if (audio && isPlaying) {
        // Restore volume
        audio.volume = isMuted ? 0 : volume
      }
    }

    window.addEventListener('poem-audio-play', handlePoemPlay)
    window.addEventListener('poem-audio-stop', handlePoemStop)

    return () => {
      window.removeEventListener('poem-audio-play', handlePoemPlay)
      window.removeEventListener('poem-audio-stop', handlePoemStop)
    }
  }, [isPlaying, isMuted, volume])

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.volume = isMuted ? 0 : volume
      audio.play().then(() => {
        setIsPlaying(true)
        setHasError(false)
      }).catch(() => {
        setHasError(true)
        setIsPlaying(false)
      })
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    const audio = audioRef.current
    if (!audio) return

    const nextMute = !isMuted
    setIsMuted(nextMute)
    audio.volume = nextMute ? 0 : volume
  }

  // If audio file doesn't exist on server, gracefully hide or keep minimal
  if (hasError) return null

  return (
    <div className="fixed bottom-20 md:bottom-6 right-6 z-40">
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="none"
        onError={() => setHasError(true)}
      />

      <div className="flex items-center gap-2 rounded-full border border-border/80 bg-background/90 backdrop-blur-md px-3 py-1.5 shadow-soft transition-all hover:border-accent/40">
        <button
          type="button"
          onClick={toggleMusic}
          className="flex items-center gap-2 text-[11px] font-sans font-medium text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
          aria-label={isPlaying ? 'Pause background ambience' : 'Play quiet background ambience'}
        >
          <Music className={`h-3.5 w-3.5 ${isPlaying ? 'text-accent animate-spin-slow' : 'text-foreground-faint'}`} />
          <span className="hidden sm:inline">
            {isPlaying ? 'Ambience On' : 'Play Ambience'}
          </span>
        </button>

        {isPlaying && (
          <button
            type="button"
            onClick={toggleMute}
            className="p-1 text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
            aria-label={isMuted ? 'Unmute ambience' : 'Mute ambience'}
            title={trackTitle}
          >
            {isMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3 text-accent" />}
          </button>
        )}
      </div>
    </div>
  )
}
