import { ReactNode } from 'react'

type SectionProps = {
  children: ReactNode
  className?: string
  as?: 'section' | 'div'
  spacing?: 'none' | 'compact' | 'default' | 'large' | 'chapter'
  dataCursorTheme?: 'dark'
}

export function Section({
  children,
  className = '',
  as: Component = 'section',
  spacing = 'default',
  dataCursorTheme,
}: SectionProps) {
  const spacings = {
    none: '',
    compact: 'py-12 md:py-16',
    default: 'py-16 md:py-20 lg:py-24',
    large: 'py-20 md:py-24 lg:py-28',
    chapter: 'py-24 md:py-28 lg:py-32',
  }

  return (
    <Component className={`${spacings[spacing]} ${className}`} data-cursor-theme={dataCursorTheme}>
      {children}
    </Component>
  )
}
