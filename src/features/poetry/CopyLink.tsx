'use client'

import { useState } from 'react'

type CopyLinkProps = {
  href: string
}

export function CopyLink({ href }: CopyLinkProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // silently fail
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="text-xs text-foreground-muted hover:text-foreground transition-colors duration-260"
      aria-live="polite"
    >
      {copied ? 'Copied' : 'Copy link'}
    </button>
  )
}
