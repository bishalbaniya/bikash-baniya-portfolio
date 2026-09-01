import { ReactNode } from 'react'

type EyebrowProps = {
  children: ReactNode
  className?: string
  as?: 'span' | 'div'
}

export function Eyebrow({ children, className = '', as: Component = 'span' }: EyebrowProps) {
  return (
    <Component
      className={`inline-block font-body text-xs font-medium uppercase tracking-wider text-foreground-muted ${className}`}
    >
      {children}
    </Component>
  )
}
