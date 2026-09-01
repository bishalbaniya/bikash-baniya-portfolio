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
}

const STORAGE_KEY = 'music'
const LEGACY_STORAGE_KEY = 'bikash_music_enabled'

export function BackgroundMusicProvider({
  children,
  audioSrc = '/audio/ambient/calm-journal.mp3',
}: BackgroundMusicProviderProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const rampTimerRef = useRef<NodeJS.Timeout | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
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

  // Audio initialization and autoplay handling
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.loop = true
    audio.volume = 0.25

    // Check user preference in localStorage (default is ON / true)
    let musicEnabled = true
    try {
      const savedPref = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY)
      if (savedPref === 'false') {
        musicEnabled = false
      }
    } catch {
      musicEnabled = true
    }

    if (!musicEnabled) {
      setIsPlaying(false)
      return
    }

    let isCleanedUp = false

    const handleFirstInteraction = () => {
      if (isCleanedUp) return
      removeListeners()
      if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true)
            setNeedsInteraction(false)
          })
          .catch((err) => {
            console.log('Playback error on interaction', err)
          })
      }
    }

    const addListeners = () => {
      const options = { once: true, passive: true }
      window.addEventListener('click', handleFirstInteraction, options)
      window.addEventListener('scroll', handleFirstInteraction, options)
      window.addEventListener('touchstart', handleFirstInteraction, options)
      window.addEventListener('keydown', handleFirstInteraction, options)
      window.addEventListener('pointerdown', handleFirstInteraction, options)
    }

    const removeListeners = () => {
      window.removeEventListener('click', handleFirstInteraction)
      window.removeEventListener('scroll', handleFirstInteraction)
      window.removeEventListener('touchstart', handleFirstInteraction)
      window.removeEventListener('keydown', handleFirstInteraction)
      window.removeEventListener('pointerdown', handleFirstInteraction)
    }

    // Attempt automatic playback immediately
    const playPromise = audio.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true)
          setNeedsInteraction(false)
        })
        .catch((error) => {
          console.log('Autoplay blocked', error)
          setNeedsInteraction(true)
          addListeners()
        })
    }

    return () => {
      isCleanedUp = true
      removeListeners()
      if (rampTimerRef.current) {
        clearInterval(rampTimerRef.current)
      }
    }
  }, [audioSrc])

  // Coordinate volume ducking with Poem voice players: 25-30% -> 10-15% -> 25-30% (1500ms fade)
  useEffect(() => {
    const handlePoemPlay = () => {
      setIsDucked(true)
      if (isPlaying && !isMuted) {
        // Duck down to 10-15% with smooth 1500ms fade
        rampVolume(0.12, 1500)
      }
    }

    const handlePoemStop = () => {
      setIsDucked(false)
      if (isPlaying && !isMuted) {
        // Smoothly restore to baseline volume with 1500ms fade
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
      try {
        localStorage.setItem(STORAGE_KEY, 'false')
        localStorage.setItem(LEGACY_STORAGE_KEY, 'false')
      } catch {}
    } else {
      audio.volume = isMuted ? 0 : (isDucked ? 0.12 : volume)
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          setNeedsInteraction(false)
          try {
            localStorage.setItem(STORAGE_KEY, 'true')
            localStorage.setItem(LEGACY_STORAGE_KEY, 'true')
          } catch {}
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
    audio.volume = nextMute ? 0 : (isDucked ? 0.12 : volume)
  }

  const setVolume = (newVol: number) => {
    setVolumeState(newVol)
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : (isDucked ? 0.12 : newVol)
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

