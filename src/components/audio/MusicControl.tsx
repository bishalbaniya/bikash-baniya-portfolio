'use client'

import React from 'react'
import { Music, VolumeX, Volume2, Volume1 } from 'lucide-react'
import { useBackgroundMusic } from './BackgroundMusicProvider'

export function MusicControl() {
  const { isPlaying, isMuted, volume, isDucked, needsInteraction, togglePlay, toggleMute, setVolume } = useBackgroundMusic()

  return (
    <aside aria-label="Audio Ambience Control" className="fixed bottom-6 right-6 z-40">
      <div className="flex items-center gap-2 rounded-full border border-border/80 bg-background/85 backdrop-blur-md px-3.5 py-2 shadow-medium transition-all hover:border-accent/40">
        <button
          type="button"
          onClick={togglePlay}
          className="flex items-center gap-2 text-xs font-sans font-medium text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
          aria-label={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
        >
          <Music className={`h-3.5 w-3.5 ${isPlaying ? 'text-accent animate-spin-slow' : 'text-foreground-faint'}`} />
          <span className="text-xs">
            {isPlaying
              ? (isDucked ? '♪ Ambient (Ducked)' : '♪ Ambient')
              : needsInteraction
                ? '♪ Ambient sound available'
                : '▶ Ambient'}
          </span>
        </button>

        {isPlaying && (
          <>
            <button
              type="button"
              onClick={toggleMute}
              className="p-1 text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
              aria-label={isMuted ? 'Unmute ambience' : 'Mute ambience'}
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
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="hidden md:block w-14 h-1 cursor-pointer appearance-none rounded-full bg-border accent-accent"
              aria-label="Ambience volume"
            />
          </>
        )}
      </div>
    </aside>
  )
}
