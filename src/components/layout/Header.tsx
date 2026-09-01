'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Container } from '@/components/ui/Container'

type HeaderProps = {
  siteName?: string
}

const navItems = [
  { href: '/journey', label: 'Journey' },
  { href: '/poetry', label: 'Poetry' },
  { href: '/gallery', label: 'Memories' },
  { href: '/notebook', label: 'Notebook' },
  { href: '/about', label: 'About' },
]

export function Header({ siteName = 'Bikash Baniya' }: HeaderProps) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border/70 bg-background/95 backdrop-blur-md py-3 shadow-[0_1px_3px_rgba(0,0,0,0.02)]'
          : 'border-b border-transparent bg-transparent py-4 md:py-6'
      }`}
    >
      <Container width="wide" className="flex items-center justify-between">
        <Link
          href="/"
          className="group flex flex-col"
          aria-label={`${siteName} — Home`}
        >
          <span className="font-display text-xl sm:text-2xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
            {siteName}
          </span>
          <span className="text-[10px] tracking-widest uppercase text-foreground-muted font-sans font-light">
            A Living Digital Journal
          </span>
        </Link>

        {/* Desktop & Tablet Navigation */}
        <nav aria-label="Main Navigation" className="hidden md:block">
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

        {/* Mobile Subtitle Indicator */}
        <div className="md:hidden text-[11px] font-sans italic text-foreground-faint">
          Bikash&apos;s Life Story
        </div>
      </Container>
    </header>
  )
}
