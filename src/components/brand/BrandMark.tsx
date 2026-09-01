import Link from 'next/link'

type BrandMarkProps = {
  className?: string
}

export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={`font-devanagari text-xl tracking-tight hover:text-foreground transition-colors duration-260 ${className}`}
      aria-label="Bikash Baniya — Home"
    >
      बि
    </Link>
  )
}
