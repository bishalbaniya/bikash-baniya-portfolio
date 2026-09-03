'use client'

import React, { createContext, useContext, useEffect, useRef, useState } from 'react'

interface BackgroundMusicContextType {
  isPlaying: boolean
  isMuted: boolean
  volume: number
  isDucked: boolean
  needsInteraction: boolean
  togglePlay: () => void
  toggleMute: () => void
  setVolume: (vol: number) => void
}

const BackgroundMusicContext = createContext<BackgroundMusicContextType | null>(null)

interface BackgroundMusicProviderProps {
  children: React.ReactNode
  audioSrc?: string
  enabled?: boolean
}

export function BackgroundMusicProvider({
  children,
  audioSrc = 'https://res.cloudinary.com/ereqj4va/video/upload/v1788409709/bikash-audio/calm-journal.mp3',
  enabled = true,
}: BackgroundMusicProviderProps) {
  const isEnabled = enabled && Boolean(audioSrc) && audioSrc !== 'none' && audioSrc !== 'disabled'
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const rampTimerRef = useRef<NodeJS.Timeout | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolumeState] = useState(0.25)
  const [isDucked, setIsDucked] = useState(false)
  const [needsInteraction, setNeedsInteraction] = useState(false)

  // Smooth Volume Ramping Helper (1500ms transition)
  const rampVolume = (targetVolume: number, durationMs = 1500) => {
    const audio = audioRef.current
    if (!audio) return

    if (rampTimerRef.current) {
      clearInterval(rampTimerRef.current)
      rampTimerRef.current = null
    }

    const startVolume = audio.volume
    const diff = targetVolume - startVolume
    if (Math.abs(diff) < 0.005) {
      audio.volume = Math.max(0, Math.min(1, targetVolume))
      return
    }

    const steps = 30
    const stepTime = durationMs / steps
    let step = 0

    rampTimerRef.current = setInterval(() => {
      step++
      const progress = step / steps
      const newVol = Math.max(0, Math.min(1, startVolume + diff * progress))
      audio.volume = newVol
      if (step >= steps) {
        if (rampTimerRef.current) {
          clearInterval(rampTimerRef.current)
          rampTimerRef.current = null
        }
        audio.volume = Math.max(0, Math.min(1, targetVolume))
      }
    }, stepTime)
  }

  // Audio mount behaviour on every page load / refresh
  useEffect(() => {
    if (!isEnabled) return
    const audio = audioRef.current
    if (!audio) return

    audio.currentTime = 0
    audio.volume = 0.25
    audio.loop = true

    let isCleanedUp = false

    const removeListeners = () => {
      window.removeEventListener('scroll', startMusic)
      window.removeEventListener('click', startMusic)
      window.removeEventListener('touchstart', startMusic)
      window.removeEventListener('keydown', startMusic)
      window.removeEventListener('pointerdown', startMusic)
    }

    function startMusic() {
      if (isCleanedUp) return
      removeListeners()
      if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true)
            setNeedsInteraction(false)
          })
          .catch((error) => {
            console.log('Autoplay interaction resume error', error)
          })
      }
    }

    const enableAutoResume = () => {
      setNeedsInteraction(true)
      const options = { once: true, passive: true }
      window.addEventListener('scroll', startMusic, options)
      window.addEventListener('click', startMusic, options)
      window.addEventListener('touchstart', startMusic, options)
      window.addEventListener('keydown', startMusic, options)
      window.addEventListener('pointerdown', startMusic, options)
    }

    // Attempt automatic playback immediately on mount
    audio
      .play()
      .then(() => {
        setIsPlaying(true)
        setNeedsInteraction(false)
      })
      .catch((error) => {
        console.log('Autoplay blocked by browser policy, enabling auto-resume on first interaction:', error)
        enableAutoResume()
      })

    return () => {
      isCleanedUp = true
      removeListeners()
      if (rampTimerRef.current) {
        clearInterval(rampTimerRef.current)
      }
    }
  }, [audioSrc])

  // Coordinate volume ducking with Poem voice recitation: 25% -> 10% -> 25% (1500ms fade)
  useEffect(() => {
    const handlePoemPlay = () => {
      setIsDucked(true)
      if (isPlaying && !isMuted) {
        // Duck down to 10% with smooth 1500ms fade
        rampVolume(0.10, 1500)
      }
    }

    const handlePoemStop = () => {
      setIsDucked(false)
      if (isPlaying && !isMuted) {
        // Smoothly restore to baseline volume (25%) with 1500ms fade
        rampVolume(volume, 1500)
      }
    }

    window.addEventListener('poem-audio-play', handlePoemPlay)
    window.addEventListener('poem-audio-stop', handlePoemStop)

    return () => {
      window.removeEventListener('poem-audio-play', handlePoemPlay)
      window.removeEventListener('poem-audio-stop', handlePoemStop)
      if (rampTimerRef.current) {
        clearInterval(rampTimerRef.current)
      }
    }
  }, [isPlaying, isMuted, volume])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.volume = isMuted ? 0 : (isDucked ? 0.10 : volume)
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          setNeedsInteraction(false)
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
    audio.volume = nextMute ? 0 : (isDucked ? 0.10 : volume)
  }

  const setVolume = (newVol: number) => {
    setVolumeState(newVol)
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : (isDucked ? 0.10 : newVol)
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
        needsInteraction,
        togglePlay,
        toggleMute,
        setVolume,
      }}
    >
      {isEnabled && (
        <audio
          ref={audioRef}
          src={audioSrc}
          loop
          preload="auto"
        />
      )}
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

