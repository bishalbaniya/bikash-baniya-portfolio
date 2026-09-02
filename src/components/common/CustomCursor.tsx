'use client'

import React, { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [hoverState, setHoverState] = useState<'default' | 'link' | 'image' | 'poetry' | 'explore'>('default')
  const [isVisible, setIsVisible] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  // Gentle, CPU-friendly spring physics with soft mass
  const cursorX = useSpring(0, { damping: 48, stiffness: 190, mass: 0.9 })
  const cursorY = useSpring(0, { damping: 48, stiffness: 190, mass: 0.9 })

  useEffect(() => {
    // Only enable on desktop screens (>= 1024px) with precise fine pointer
    const checkDesktop = () => {
      const isFinePointer = window.matchMedia('(pointer: fine)').matches
      const isWideScreen = window.innerWidth >= 1024
      setIsDesktop(isFinePointer && isWideScreen)
    }

    checkDesktop()
    window.addEventListener('resize', checkDesktop, { passive: true })

    let rafId: number | null = null

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return

      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        cursorX.set(e.clientX)
        cursorY.set(e.clientY)
        if (!isVisible) setIsVisible(true)
      })
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      if (target.closest('[data-cursor="poetry"]') || target.closest('.poem-reading-stanza')) {
        setHoverState('poetry')
      } else if (target.closest('[data-cursor="explore"]')) {
        setHoverState('explore')
      } else if (target.closest('[data-cursor="image"]') || target.closest('img') || target.closest('.memory-frame')) {
        setHoverState('image')
      } else if (target.closest('a') || target.closest('button') || target.closest('[role="button"]') || target.closest('input')) {
        setHoverState('link')
      } else {
        setHoverState('default')
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseover', handleMouseOver, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('resize', checkDesktop)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [cursorX, cursorY, isVisible])

  if (!isDesktop || !isVisible) return null

  // Refined soft scale dimensions (image cursor sized naturally near link cursor)
  const sizeVariants = {
    default: { width: 18, height: 18, opacity: 0.5, backgroundColor: '#8B7355' },
    link: { width: 44, height: 44, opacity: 0.2, backgroundColor: '#8B7355' },
    image: { width: 52, height: 52, opacity: 0.18, backgroundColor: '#8B7355' },
    poetry: { width: 44, height: 44, opacity: 0.22, backgroundColor: '#8B7355' },
    explore: { width: 48, height: 48, opacity: 0.2, backgroundColor: '#8B7355' },
  }

  const cursorLabel: Record<typeof hoverState, string | null> = {
    default: null,
    link: null,
    image: 'View',
    poetry: 'Read',
    explore: 'Explore',
  }

  return (
    <motion.div
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={sizeVariants[hoverState]}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full mix-blend-multiply backdrop-blur-[0.5px] flex items-center justify-center"
    >
      {cursorLabel[hoverState] && (
        <span
          style={{ fontSize: '8px', color: 'rgba(255,255,255,0.9)', fontFamily: 'system-ui', letterSpacing: '0.05em', userSelect: 'none' }}
        >
          {cursorLabel[hoverState]}
        </span>
      )}
    </motion.div>
  )
}
