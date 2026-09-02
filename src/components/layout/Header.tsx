'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { Menu, X, Search } from 'lucide-react'
import { SearchModal } from '@/components/search/SearchModal'

type HeaderProps = {
  siteName?: string
}

const navItems = [
  { href: '/journey', label: 'Journey' },
  { href: '/poetry', label: 'Poetry' },
  { href: '/memories', label: 'Memories' },
  { href: '/notebook', label: 'Notebook' },
  { href: '/about', label: 'About' },
]

export function Header({ siteName = 'Bikash Baniya' }: HeaderProps) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const openSearch = useCallback(() => setSearchOpen(true), [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])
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

  // Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border/60 bg-background/70 backdrop-blur-[18px] saturate-[180%] py-3 shadow-[0_4px_24px_rgba(0,0,0,0.03)]'
          : 'border-b border-transparent bg-transparent py-4 md:py-5'
      }`}
    >
      <Container width="wide" className="flex items-center justify-between">
        <Link
          href="/"
          prefetch={true}
          className="group inline-block py-1"
          aria-label={`${siteName} — Home`}
        >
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

          {/* Search Trigger — Desktop */}
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search (Cmd+K)"
            title="Search (⌘K)"
            className="ml-4 p-1.5 text-foreground-muted hover:text-foreground transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            <Search className="h-4 w-4" />
          </button>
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
          {/* Search Trigger — Mobile */}
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search"
            className="ml-2 p-1.5 text-foreground-muted hover:text-foreground transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>
      </Container>

      {/* Search Modal — portal rendered */}
      {searchOpen && <SearchModal onClose={closeSearch} />}

      {/* Mobile Slide-down Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border/80 bg-background/98 backdrop-blur-lg px-6 py-5 shadow-medium">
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
  )
}
