import { ReactNode } from 'react'

type TextLinkProps = {
  children: ReactNode
  href?: string
  className?: string
  onClick?: () => void
  tone?: 'default' | 'inverse'
}

export function TextLink({
  children,
  href,
  className = '',
  onClick,
  tone = 'default',
}: TextLinkProps) {
  const isInverse = tone === 'inverse'

  const base =
    'group inline-flex items-center gap-2 border-b pb-1 font-body text-sm font-medium transition-colors duration-260'

  const tones = {
    default: 'border-border text-foreground hover:text-accent',
    inverse: 'border-dark-border text-dark-foreground hover:text-dark-muted',
  }

  const arrow = isInverse
    ? 'text-dark-foreground group-hover:translate-x-1 group-hover:text-dark-muted'
    : 'text-foreground group-hover:translate-x-1 group-hover:text-accent'

  const classNameString = `${base} ${tones[tone]} ${className}`

  const content = (
    <>
      <span>{children}</span>
      <span className={`transition-transform duration-260 ${arrow}`} aria-hidden="true">
        →
      </span>
    </>
  )

  if (href) {
    return (
      <a href={href} className={classNameString}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classNameString}>
      {content}
    </button>
  )
}
