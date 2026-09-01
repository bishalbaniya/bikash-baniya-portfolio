import { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors duration-260 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    primary: 'bg-foreground text-background hover:bg-foreground/90',
    secondary: 'border border-border text-foreground hover:bg-foreground/5',
    ghost: 'text-foreground hover:text-accent',
  }

  const classNameString = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classNameString}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classNameString}>
      {children}
    </button>
  )
}
