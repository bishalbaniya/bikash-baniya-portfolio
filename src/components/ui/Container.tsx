import { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
  as?: 'div' | 'main' | 'section' | 'article'
  width?: 'default' | 'wide' | 'narrow' | 'reading'
}

export function Container({
  children,
  className = '',
  as: Component = 'div',
  width = 'default',
}: ContainerProps) {
  const widths = {
    default: 'max-w-6xl',
    wide: 'max-w-[1440px]',
    narrow: 'max-w-[880px]',
    reading: 'max-w-prose',
  }

  return (
    <Component className={`mx-auto w-full px-5 md:px-8 lg:px-12 ${widths[width]} ${className}`}>
      {children}
    </Component>
  )
}
