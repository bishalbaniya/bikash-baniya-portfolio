import Link from 'next/link'

type FooterProps = {
  children?: React.ReactNode
}

export function Footer({ children }: FooterProps) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-8 md:px-8 md:py-12 lg:px-12">
        {children}
      </div>
    </footer>
  )
}

export function FooterNav() {
  return (
    <nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm">
      <Link href="/journey" className="text-foreground-muted hover:text-foreground transition-colors duration-260">
        Journey
      </Link>
      <Link href="/poetry" className="text-foreground-muted hover:text-foreground transition-colors duration-260">
        Poetry
      </Link>
      <Link href="/memories" className="text-foreground-muted hover:text-foreground transition-colors duration-260">
        Memories
      </Link>
      <Link href="/about" className="text-foreground-muted hover:text-foreground transition-colors duration-260">
        About
      </Link>
    </nav>
  )
}

export function FooterBrand() {
  return (
    <p className="text-sm text-foreground-muted">Bikash Baniya</p>
  )
}
