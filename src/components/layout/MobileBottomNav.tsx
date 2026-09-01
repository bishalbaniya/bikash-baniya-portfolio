'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Compass, Feather, Image as ImageIcon, User } from 'lucide-react'

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/journey', label: 'Journey', icon: Compass },
  { href: '/poetry', label: 'Poetry', icon: Feather },
  { href: '/gallery', label: 'Memories', icon: ImageIcon },
  { href: '/about', label: 'About', icon: User },
]

export function MobileBottomNav() {
  const pathname = usePathname()

  // Do not show bottom nav in admin area
  if (pathname.startsWith('/admin')) {
    return null
  }

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-border/70 bg-background/95 backdrop-blur-lg px-3 py-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.03)]"
    >
      <ul className="flex items-center justify-around">
        {navItems.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href)
          const Icon = item.icon

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-medium tracking-wider uppercase font-sans transition-all duration-300 ${
                  isActive
                    ? 'text-accent font-semibold scale-105'
                    : 'text-foreground-muted hover:text-foreground active:scale-95'
                }`}
              >
                <Icon
                  className={`h-4 w-4 transition-colors ${
                    isActive ? 'text-accent stroke-[2.2]' : 'text-foreground-muted stroke-[1.5]'
                  }`}
                />
                <span>{item.label}</span>
                {isActive && (
                  <span className="h-1 w-1 rounded-full bg-accent mt-0.5" />
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
