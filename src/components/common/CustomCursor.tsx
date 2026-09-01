'use client'

import React, { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [hoverState, setHoverState] = useState<'default' | 'link' | 'image' | 'poetry'>('default')
  const [isVisible, setIsVisible] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  // Slower, calmer spring physics (editorial, gentle trailing)
  const cursorX = useSpring(0, { damping: 42, stiffness: 220, mass: 0.8 })
  const cursorY = useSpring(0, { damping: 42, stiffness: 220, mass: 0.8 })

  useEffect(() => {
    // Only enable on desktop (>= 1024px screen width and fine pointer)
    const checkDesktop = () => {
      const isFinePointer = window.matchMedia('(pointer: fine)').matches
      const isWideScreen = window.innerWidth >= 1024
      setIsDesktop(isFinePointer && isWideScreen)
    }

    checkDesktop()
    window.addEventListener('resize', checkDesktop, { passive: true })

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      if (target.closest('[data-cursor="poetry"]') || target.closest('.poem-reading-stanza')) {
        setHoverState('poetry')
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
      window.removeEventListener('resize', checkDesktop)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [cursorX, cursorY, isVisible])

  if (!isDesktop || !isVisible) return null

  const sizeVariants = {
    default: { width: 14, height: 14, opacity: 0.6, backgroundColor: '#8B7355' },
    link: { width: 36, height: 36, opacity: 0.22, backgroundColor: '#8B7355' },
    image: { width: 52, height: 52, opacity: 0.18, backgroundColor: '#8B7355' },
    poetry: { width: 32, height: 32, opacity: 0.25, backgroundColor: '#8B7355' },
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
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full mix-blend-multiply backdrop-blur-[0.5px]"
    />
  )
}
