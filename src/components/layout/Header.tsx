'use client'
import { MusicControl } from '../audio/MusicControl'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useRef } from 'react'
export function Header({ clock }: { clock?: string }) {
  const path = usePathname()
  const [open, set] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          set(false)
          toggle.current?.focus()
        }
      }}
    >
      <Link className="byline" href="/" onClick={() => set(false)}>
        Bikash Baniya
      </Link>
      <MusicControl />
      <button ref={toggle} aria-expanded={open} aria-controls="pages" onClick={() => set(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="pages" aria-label="Main" data-open={open}>
        {['Poetry', 'Memories', 'Notebook', 'About'].map((label) => {
          const url = '/' + label.toLowerCase()
          return (
            <Link
              key={url}
              href={url}
              aria-current={path.startsWith(url) ? 'page' : undefined}
              onClick={() => set(false)}
            >
              {label}
            </Link>
          )
        })}
      </nav>
      {clock && <span className="local-clock">{clock}</span>}
    </header>
  )
}
