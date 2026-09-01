'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export function ScrollReset() {
  const pathname = usePathname()

  useEffect(() => {
    // Prevent browser from restoring previous scroll position on refresh
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    // Scroll to top instantly on initial page load / refresh
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    // Scroll to top on route change (unless hash link is present)
    if (typeof window !== 'undefined' && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [pathname])

  return null
}
