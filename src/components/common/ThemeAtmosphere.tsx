'use client'

import React from 'react'
import { usePathname } from 'next/navigation'

interface ThemeAtmosphereProps {
  children: React.ReactNode
}

export function ThemeAtmosphere({ children }: ThemeAtmosphereProps) {
  const pathname = usePathname()

  let theme = 'home'
  if (pathname.startsWith('/memories') || pathname.startsWith('/gallery')) {
    theme = 'gallery'
  } else if (pathname.startsWith('/poetry')) {
    theme = 'poetry'
  } else if (pathname.startsWith('/journey')) {
    theme = 'journey'
  }

  return (
    <div data-theme={theme} className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      {children}
    </div>
  )
}
