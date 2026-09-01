'use client'

import { useEffect, useState } from 'react'
import { ReadingControls } from './ReadingControls'

type ReadingMode = 'paper' | 'dark'

export function ReadingControlsClient() {
  const [mode, setMode] = useState<ReadingMode>('paper')

  useEffect(() => {
    const root = document.documentElement
    if (mode === 'dark') {
      root.style.setProperty('--background', '#162033')
      root.style.setProperty('--foreground', '#F5F2EA')
      root.style.setProperty('--foreground-muted', '#D9D6CF')
      root.style.setProperty('--border', '#2a2a2a')
      root.style.setProperty('--accent', '#C28B55')
      root.style.setProperty('--background-elevated', '#1a2a40')
      const section = document.querySelector('[data-reading-controls]')
      if (section) {
        section.setAttribute('data-cursor-theme', 'dark')
      }
    } else {
      root.style.setProperty('--background', '#F5F2EA')
      root.style.setProperty('--foreground', '#111827')
      root.style.setProperty('--foreground-muted', '#646B73')
      root.style.setProperty('--border', '#D9D6CF')
      root.style.setProperty('--accent', '#5D7896')
      root.style.setProperty('--background-elevated', '#FBF9F4')
      const section = document.querySelector('[data-reading-controls]')
      if (section) {
        section.removeAttribute('data-cursor-theme')
      }
    }
  }, [mode])

  return (
    <ReadingControls mode={mode} onModeChange={setMode} />
  )
}
