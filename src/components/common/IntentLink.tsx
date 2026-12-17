'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { ComponentProps } from 'react'

type Props = Omit<ComponentProps<typeof Link>, 'href' | 'prefetch'> & { href: string }

// Keep the opening screen's bandwidth for the portrait, fonts and current route.
export function IntentLink({ href, ...props }: Props) {
  const router = useRouter()
  const warm = () => router.prefetch(href)
  return (
    <Link {...props} href={href} prefetch={false} onMouseEnter={warm} onFocus={warm} onTouchStart={warm} />
  )
}
