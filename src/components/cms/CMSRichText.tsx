'use client'

import React from 'react'

type CMSRichTextProps = {
  data?: unknown
  className?: string
  variant?: 'body' | 'poem'
}

function extractText(node: unknown): string {
  if (!node) return ''
  if (typeof node === 'string') return node
  if (typeof node === 'number') return String(node)

  if (typeof node === 'object') {
    const obj = node as Record<string, unknown>
    if (obj.text && typeof obj.text === 'string') {
      return obj.text
    }
    if (Array.isArray(obj.children)) {
      return obj.children.map(extractText).join('')
    }
    if (obj.root && typeof obj.root === 'object') {
      return extractText(obj.root)
    }
  }
  return ''
}

export function CMSRichText({
  data,
  className = '',
  variant = 'body',
}: CMSRichTextProps) {
  if (!data) return null

  const variantClass =
    variant === 'poem'
      ? 'cms-rich-text cms-rich-text-poem'
      : 'cms-rich-text'

  if (typeof data === 'string') {
    // If it's a poem or contains paragraphs separated by double newlines
    const paragraphs = data.split(/\n\n+/)
    return (
      <div className={`${variantClass} ${className}`}>
        {paragraphs.map((p, idx) => (
          <p key={idx} style={{ whiteSpace: 'pre-wrap' }}>
            {p}
          </p>
        ))}
      </div>
    )
  }

  // If it's a rich text object (e.g. Lexical / Slate AST)
  if (typeof data === 'object') {
    const extracted = extractText(data)
    if (extracted) {
      const paragraphs = extracted.split(/\n\n+/)
      return (
        <div className={`${variantClass} ${className}`}>
          {paragraphs.map((p, idx) => (
            <p key={idx} style={{ whiteSpace: 'pre-wrap' }}>
              {p}
            </p>
          ))}
        </div>
      )
    }
  }

  return null
}
