'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Menu, X } from 'lucide-react'

type HeaderProps = {
  siteName?: string
  logoUrl?: string | null
}

const navItems = [
  { href: '/journey', label: 'Journey' },
  { href: '/poetry', label: 'Poetry' },
  { href: '/memories', label: 'Memories' },
  { href: '/notebook', label: 'Notebook' },
  { href: '/about', label: 'About' },
]

export function Header({
  siteName = 'Bikash Baniya',
  logoUrl = null,
}: HeaderProps) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [prevPathname, setPrevPathname] = useState(pathname)

  // Adjust state during render when pathname changes
  if (prevPathname !== pathname) {
    setPrevPathname(pathname)
    setMobileMenuOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])


  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <>
      {/* Mobile Backdrop Overlay - Click outside to collapse */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-transparent md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-border/40 bg-background/60 backdrop-blur-md py-3 shadow-[0_2px_12px_rgba(0,0,0,0.03)]'
            : 'border-b border-transparent bg-transparent py-4 md:py-5'
        }`}
      >
        <Container width="wide" className="flex items-center justify-between">
          <Link
            href="/"
            prefetch={true}
            className="group inline-flex items-center gap-2.5 sm:gap-3 py-1"
            aria-label={`${siteName} — Home`}
          >
            {logoUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoUrl}
                alt={siteName}
                className="h-7 sm:h-8 w-auto max-w-[140px] object-contain transition-transform duration-200 group-hover:scale-105 rounded-sm"
              />
            )}
            <span className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
              {siteName}
            </span>
          </Link>

          {/* Desktop & Tablet Navigation */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-2">
            <ul className="flex items-center gap-7">
              {navItems.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href)

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch={true}
                      className={`relative text-xs tracking-wider uppercase font-medium transition-all duration-200 py-1 ${
                        isActive
                          ? 'text-foreground font-semibold'
                          : 'text-foreground-muted hover:text-foreground'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent" />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Mobile Navigation Toggle */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-foreground-muted hover:text-foreground transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>

        {/* Mobile Slide-down Navigation Panel */}
        {mobileMenuOpen && (
          <div className="relative z-40 md:hidden border-b border-border/80 bg-background/98 backdrop-blur-xl px-6 py-5 shadow-medium">
            <ul className="flex flex-col gap-4">
              {navItems.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href)

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch={true}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-1.5 text-sm uppercase tracking-wider font-sans transition-colors ${
                        isActive
                          ? 'text-accent font-semibold'
                          : 'text-foreground-muted hover:text-foreground'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </header>
    </>
  )
}
