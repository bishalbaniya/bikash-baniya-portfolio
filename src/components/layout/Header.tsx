'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Container } from '@/components/ui/Container'
import { MobileMenu } from './MobileMenu'

type HeaderProps = {
  siteName?: string
}

const navItems = [
  { href: '/journey', label: 'Journey' },
  { href: '/poetry', label: 'Poetry' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/notebook', label: 'Notebook' },
  { href: '/about', label: 'About' },
]

export function Header({ siteName = 'Bikash Baniya' }: HeaderProps) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-260 ${
        scrolled ? 'border-border bg-background/98' : 'border-transparent bg-background/95'
      }`}
    >
      <Container width="wide" className="flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-xl tracking-tight" aria-label={`${siteName} — Home`}>
          {siteName}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href)

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm font-medium transition-colors duration-260 ${
                      isActive
                        ? 'text-foreground underline underline-offset-4 decoration-border'
                        : 'text-foreground-muted hover:text-foreground'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <MobileMenu items={navItems} />
      </Container>
    </header>
  )
}
