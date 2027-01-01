'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

interface MusicState {
  isPlaying: boolean
  isMuted: boolean
  volume: number
  failed: boolean
  togglePlay: () => void
  setVolume: (volume: number) => void
}
const BackgroundMusicContext = createContext<MusicState | null>(null)
export function useBackgroundMusic() {
  return useContext(BackgroundMusicContext)
}

export function BackgroundMusicProvider({
  children,
  audioSrc,
  enabled,
  initialVolume = 0.25,
  poetryVolume = 0.18,
}: {
  children: ReactNode
  audioSrc?: string
  enabled: boolean
  initialVolume?: number
  poetryVolume?: number
}) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setPlaying] = useState(false)
  const [isMuted, setMuted] = useState(false)
  const [volume, setLevel] = useState(initialVolume)
  const [failed, setFailed] = useState(false)
  const paused = useRef(false)
  const ducked = useRef(false)
  const level = useRef(initialVolume)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    let active = true
    const muted = initialVolume === 0
    paused.current = false
    level.current = initialVolume
    audio.volume = ducked.current ? initialVolume * poetryVolume : initialVolume
    audio.muted = muted
    queueMicrotask(() => {
      if (!active) return
      setLevel(initialVolume)
      setMuted(muted)
    })

    function stopWaiting() {
      document.removeEventListener('click', onGesture)
      document.removeEventListener('keydown', onGesture)
    }
    function onGesture(event: Event) {
      if (event.target instanceof Element && event.target.closest('.music-control,.recitation')) return
      if (
        event instanceof KeyboardEvent &&
        (event.repeat || event.ctrlKey || event.metaKey || event.key === 'Tab')
      )
        return
      attempt()
    }
    function attempt() {
      if (!audio || paused.current || !active) return
      audio
        .play()
        .then(stopWaiting)
        .catch((error) => {
          if (!active || error.name === 'AbortError') return
          if (error.name === 'NotAllowedError') {
            document.addEventListener('click', onGesture)
            document.addEventListener('keydown', onGesture)
          } else setFailed(true)
        })
    }
    function lower() {
      ducked.current = true
      if (audio) audio.volume = level.current * poetryVolume
    }
    function restore() {
      ducked.current = false
      if (audio) audio.volume = level.current
    }
    window.addEventListener('poem-audio-play', lower)
    window.addEventListener('poem-audio-stop', restore)
    if (!paused.current) attempt()
    return () => {
      active = false
      stopWaiting()
      audio.pause()
      window.removeEventListener('poem-audio-play', lower)
      window.removeEventListener('poem-audio-stop', restore)
    }
  }, [audioSrc, enabled, initialVolume, poetryVolume])

  function togglePlay() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.muted) {
      const restored = level.current || initialVolume || 0.25
      level.current = restored
      setLevel(restored)
      audio.volume = ducked.current ? restored * poetryVolume : restored
      audio.muted = false
      setMuted(false)
      paused.current = false
    } else {
      paused.current = !audio.paused
    }
    if (paused.current) {
      audio.pause()
      return
    }
    if (audio.error) audio.load()
    audio.play().catch((error) => {
      if (error.name !== 'AbortError') setFailed(true)
    })
  }
  function setVolume(value: number) {
    const audio = audioRef.current
    if (!audio) return
    const muted = value === 0
    if (!muted) {
      level.current = value
      setLevel(value)
      audio.volume = ducked.current ? value * poetryVolume : value
    }
    audio.muted = muted
    setMuted(muted)
    if (!muted && audio.paused) togglePlay()
  }
  if (!enabled || !audioSrc) return children
  return (
    <BackgroundMusicContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        failed,
        togglePlay,
        setVolume,
      }}
    >
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        preload="none"
        onPlaying={() => {
          setPlaying(true)
          setFailed(false)
        }}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false)
          setFailed(true)
        }}
      />
      {children}
    </BackgroundMusicContext.Provider>
  )
}
