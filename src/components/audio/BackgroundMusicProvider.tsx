'use client'

import React, { createContext, useContext, useEffect, useRef, useState } from 'react'

interface BackgroundMusicContextType {
  isPlaying: boolean
  isMuted: boolean
  volume: number
  isDucked: boolean
  togglePlay: () => void
  toggleMute: () => void
  setVolume: (vol: number) => void
}

const BackgroundMusicContext = createContext<BackgroundMusicContextType | null>(null)

interface BackgroundMusicProviderProps {
  children: React.ReactNode
  audioSrc?: string
}

export function BackgroundMusicProvider({
  children,
  audioSrc = '/audio/ambient/calm-journal.mp3',
}: BackgroundMusicProviderProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const rampTimerRef = useRef<NodeJS.Timeout | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolumeState] = useState(0.35)
  const [isDucked, setIsDucked] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)

  // Smooth Volume Ramping Helper
  const rampVolume = (targetVolume: number, durationMs = 350) => {
    const audio = audioRef.current
    if (!audio) return

    if (rampTimerRef.current) {
      clearInterval(rampTimerRef.current)
      rampTimerRef.current = null
    }

    const startVolume = audio.volume
    const diff = targetVolume - startVolume
    if (Math.abs(diff) < 0.01) {
      audio.volume = targetVolume
      return
    }

    const steps = 12
    const stepTime = durationMs / steps
    let step = 0

    rampTimerRef.current = setInterval(() => {
      step++
      const progress = step / steps
      const newVol = Math.max(0, Math.min(1, startVolume + diff * progress))
      audio.volume = newVol
      if (step >= steps) {
        if (rampTimerRef.current) clearInterval(rampTimerRef.current)
        audio.volume = Math.max(0, Math.min(1, targetVolume))
      }
    }, stepTime)
  }

  // Autoplay attempt / listen for initial interaction
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume

    // Try auto-play
    const playPromise = audio.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true)
        })
        .catch(() => {
          // Autoplay blocked by browser policy; wait for first user interaction
          const handleFirstClick = () => {
            if (!hasInteracted && audioRef.current) {
              setHasInteracted(true)
              audioRef.current.play().then(() => {
                setIsPlaying(true)
              }).catch(() => {})
            }
            window.removeEventListener('pointerdown', handleFirstClick)
            window.removeEventListener('keydown', handleFirstClick)
          }

          window.addEventListener('pointerdown', handleFirstClick, { once: true })
          window.addEventListener('keydown', handleFirstClick, { once: true })
        })
    }
  }, [hasInteracted, volume])

  // Coordinate volume ducking with Poem voice players
  useEffect(() => {
    const handlePoemPlay = () => {
      setIsDucked(true)
      if (isPlaying && !isMuted) {
        const duckedTarget = Math.max(0.08, volume * 0.45)
        rampVolume(duckedTarget, 300)
      }
    }

    const handlePoemStop = () => {
      setIsDucked(false)
      if (isPlaying && !isMuted) {
        rampVolume(volume, 400)
      }
    }

    window.addEventListener('poem-audio-play', handlePoemPlay)
    window.addEventListener('poem-audio-stop', handlePoemStop)

    return () => {
      window.removeEventListener('poem-audio-play', handlePoemPlay)
      window.removeEventListener('poem-audio-stop', handlePoemStop)
      if (rampTimerRef.current) clearInterval(rampTimerRef.current)
    }
  }, [isPlaying, isMuted, volume])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.volume = isMuted ? 0 : (isDucked ? Math.max(0.08, volume * 0.45) : volume)
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
        })
        .catch(() => {
          setIsPlaying(false)
        })
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    const nextMute = !isMuted
    setIsMuted(nextMute)
    audio.volume = nextMute ? 0 : (isDucked ? Math.max(0.08, volume * 0.45) : volume)
  }

  const setVolume = (newVol: number) => {
    setVolumeState(newVol)
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : (isDucked ? Math.max(0.08, newVol * 0.45) : newVol)
    }
    if (newVol > 0 && isMuted) {
      setIsMuted(false)
    }
  }

  return (
    <BackgroundMusicContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        isDucked,
        togglePlay,
        toggleMute,
        setVolume,
      }}
    >
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="auto"
      />
      {children}
    </BackgroundMusicContext.Provider>
  )
}

export function useBackgroundMusic() {
  const context = useContext(BackgroundMusicContext)
  if (!context) {
    throw new Error('useBackgroundMusic must be used within a BackgroundMusicProvider')
  }
  return context
}
