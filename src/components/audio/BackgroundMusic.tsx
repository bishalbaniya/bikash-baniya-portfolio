'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Music, VolumeX, Volume2, Volume1 } from 'lucide-react'

interface BackgroundMusicProps {
  audioSrc?: string
  trackTitle?: string
}

export function BackgroundMusic({
  audioSrc = '/audio/ambient-calm.mp3',
  trackTitle = 'Quiet Journey Ambience',
}: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.4)
  const [hasError, setHasError] = useState(false)
  const [isDucked, setIsDucked] = useState(false)

  // Coordinate volume ducking with PoemAudioPlayer
  useEffect(() => {
    const handlePoemPlay = () => {
      setIsDucked(true)
      const audio = audioRef.current
      if (audio && isPlaying) {
        // Duck volume down 70%
        audio.volume = isMuted ? 0 : Math.max(0.06, volume * 0.3)
      }
    }

    const handlePoemStop = () => {
      setIsDucked(false)
      const audio = audioRef.current
      if (audio && isPlaying) {
        // Restore full volume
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
      audio.volume = isMuted ? 0 : (isDucked ? Math.max(0.06, volume * 0.3) : volume)
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          setHasError(false)
        })
        .catch(() => {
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
    audio.volume = nextMute ? 0 : (isDucked ? Math.max(0.06, volume * 0.3) : volume)
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value)
    setVolume(newVol)
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : (isDucked ? Math.max(0.06, newVol * 0.3) : newVol)
    }
    if (newVol > 0 && isMuted) {
      setIsMuted(false)
    }
  }

  if (hasError) return null

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="none"
        onError={() => setHasError(true)}
      />

      <div className="flex items-center gap-2 rounded-full border border-border/80 bg-background/95 backdrop-blur-md px-3.5 py-2 shadow-medium transition-all hover:border-accent/40">
        <button
          type="button"
          onClick={toggleMusic}
          className="flex items-center gap-2 text-xs font-sans font-medium text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
          aria-label={isPlaying ? 'Pause background ambience' : 'Play quiet background ambience'}
        >
          <Music className={`h-3.5 w-3.5 ${isPlaying ? 'text-accent animate-spin-slow' : 'text-foreground-faint'}`} />
          <span className="hidden sm:inline">
            {isPlaying ? (isDucked ? 'Ambience (Ducked)' : 'Ambience On') : 'Play Ambience'}
          </span>
        </button>

        {isPlaying && (
          <>
            <button
              type="button"
              onClick={toggleMute}
              className="p-1 text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
              aria-label={isMuted ? 'Unmute ambience' : 'Mute ambience'}
              title={trackTitle}
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : volume > 0.5 ? (
                <Volume2 className="h-3.5 w-3.5 text-accent" />
              ) : (
                <Volume1 className="h-3.5 w-3.5 text-accent" />
              )}
            </button>

            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="hidden md:block w-14 h-1 cursor-pointer appearance-none rounded-full bg-border accent-accent"
              aria-label="Ambience volume"
            />
          </>
        )}
      </div>
    </div>
  )
}

