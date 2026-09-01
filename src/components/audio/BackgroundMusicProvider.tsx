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
  audioSrc = '/audio/ambient-calm.mp3',
}: BackgroundMusicProviderProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolumeState] = useState(0.35)
  const [isDucked, setIsDucked] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)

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
      const audio = audioRef.current
      if (audio && isPlaying) {
        audio.volume = isMuted ? 0 : Math.max(0.06, volume * 0.25)
      }
    }

    const handlePoemStop = () => {
      setIsDucked(false)
      const audio = audioRef.current
      if (audio && isPlaying) {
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

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.volume = isMuted ? 0 : (isDucked ? Math.max(0.06, volume * 0.25) : volume)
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
    audio.volume = nextMute ? 0 : (isDucked ? Math.max(0.06, volume * 0.25) : volume)
  }

  const setVolume = (newVol: number) => {
    setVolumeState(newVol)
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : (isDucked ? Math.max(0.06, newVol * 0.25) : newVol)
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
