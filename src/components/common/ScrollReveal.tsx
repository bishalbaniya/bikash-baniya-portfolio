'use client'

import React, { useEffect, useRef, useState } from 'react'

interface ScrollRevealProps {
  children: React.ReactNode
  id?: string
  className?: string
  delay?: number
  threshold?: number
}

export function ScrollReveal({
  children,
  id,
  className = '',
  delay = 0,
  threshold = 0.08,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(node)
          observer.disconnect()
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -25px 0px',
      },
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
    }
  }, [threshold])

  return (
    <div
      ref={ref}
      id={id}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
      }}
      className={`scroll-reveal-container ${isVisible ? 'is-revealed' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
