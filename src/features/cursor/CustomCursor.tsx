'use client'

import { useEffect, useRef, useState } from 'react'
import { features } from '@/lib/features'

const CURSOR_SIZE = 28
const CURSOR_SCALE_LINK = 1.45
const CURSOR_SCALE_GALLERY = 1.7

const COLORS = {
  light: { border: '#111827' },
  dark: { border: '#F5F2EA' },
}

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)
  const readyRef = useRef(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!features.customCursor) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (!window.matchMedia('(hover: hover)').matches) return

    const handleMouseMove = (event: MouseEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY }
      if (!readyRef.current) {
        currentRef.current = { x: event.clientX, y: event.clientY }
        readyRef.current = true
        setReady(true)
      }
    }

    const handleMouseOver = (event: MouseEvent) => {
      const cursor = cursorRef.current
      if (!cursor) return
      const target = event.target as HTMLElement

      const isDark = target.closest('[data-cursor-theme="dark"]') !== null

      if (target.closest('img, [class*="gallery-item-media"]')) {
        cursor.style.width = `${CURSOR_SIZE * CURSOR_SCALE_GALLERY}px`
        cursor.style.height = `${CURSOR_SIZE * CURSOR_SCALE_GALLERY}px`
        cursor.style.borderColor = isDark ? COLORS.dark.border : COLORS.light.border
      } else if (target.closest('a, button, [role="button"]')) {
        cursor.style.width = `${CURSOR_SIZE * CURSOR_SCALE_LINK}px`
        cursor.style.height = `${CURSOR_SIZE * CURSOR_SCALE_LINK}px`
        cursor.style.borderColor = isDark ? COLORS.dark.border : COLORS.light.border
      } else {
        cursor.style.width = `${CURSOR_SIZE}px`
        cursor.style.height = `${CURSOR_SIZE}px`
        cursor.style.borderColor = isDark ? COLORS.dark.border : COLORS.light.border
      }
    }

    const animate = () => {
      const cursor = cursorRef.current
      if (!cursor) {
        rafRef.current = requestAnimationFrame(animate)
        return
      }

      const target = targetRef.current
      const current = currentRef.current

      current.x += (target.x - current.x) * 0.15
      current.y += (target.y - current.y) * 0.15

      cursor.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`
      rafRef.current = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseOver)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  if (!features.customCursor || !ready) return null

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block"
      style={{
        width: CURSOR_SIZE,
        height: CURSOR_SIZE,
        border: '1.5px solid #111827',
        borderRadius: '50%',
        opacity: 0.9,
        transition: 'width 200ms var(--ease-standard), height 200ms var(--ease-standard), border-color 200ms var(--ease-standard)',
      }}
      aria-hidden="true"
    />
  )
}