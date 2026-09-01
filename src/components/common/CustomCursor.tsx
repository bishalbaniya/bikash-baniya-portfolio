'use client'

import React, { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [hoverState, setHoverState] = useState<'default' | 'link' | 'image' | 'poetry'>('default')
  const [isVisible, setIsVisible] = useState(false)

  const cursorX = useSpring(0, { damping: 28, stiffness: 350 })
  const cursorY = useSpring(0, { damping: 28, stiffness: 350 })

  useEffect(() => {
    // Only enable on desktop with fine pointer
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsVisible(true)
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
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [cursorX, cursorY])

  if (!isVisible) return null

  const sizeVariants = {
    default: { width: 8, height: 8, opacity: 0.7, backgroundColor: '#8B7355' },
    link: { width: 28, height: 28, opacity: 0.25, backgroundColor: '#8B7355' },
    image: { width: 36, height: 36, opacity: 0.2, backgroundColor: '#8B7355' },
    poetry: { width: 24, height: 24, opacity: 0.3, backgroundColor: '#8B7355' },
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
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full mix-blend-multiply backdrop-blur-[0.5px]"
    />
  )
}
