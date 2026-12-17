'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Play, Pause } from 'lucide-react'

interface PoemAudioPlayerProps {
  audioUrl: string
  title?: string
  className?: string
}

export function PoemAudioPlayer({ audioUrl, title, className = '' }: PoemAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [failed, setFailed] = useState(false)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    // Create audio instance completely independent of DOM
    const audio = new Audio(audioUrl)
    audio.preload = 'metadata'
    audioRef.current = audio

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

    function fail() {
      handleEnded()
      setFailed(true)
    }
    audio.addEventListener('error', fail)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.pause()
      window.dispatchEvent(new CustomEvent('poem-audio-stop'))
      audio.removeEventListener('error', fail)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [audioUrl])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      setIsPlaying(false)
      window.dispatchEvent(new CustomEvent('poem-audio-stop'))
      return
    }
    audio
      .play()
      .then(() => {
        if (audioRef.current === audio && !audio.paused) {
          setIsPlaying(true)
          window.dispatchEvent(new CustomEvent('poem-audio-play'))
        }
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setFailed(true)
      })
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return
    const newTime = Number(e.target.value)
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  if (failed) return null
  const elapsed = Math.floor(currentTime)
  return (
    <div className={'recitation ' + className}>
      <button type="button" onClick={togglePlay}>
        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        {isPlaying ? 'Pause' : 'Listen'}
      </button>
      <input
        type="range"
        min={0}
        max={duration || 100}
        disabled={!duration}
        value={currentTime}
        onChange={handleSeek}
        aria-label={title + ' progress'}
      />
      <time>
        {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}
      </time>
    </div>
  )
}
