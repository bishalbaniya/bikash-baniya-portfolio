'use client'

import {
  RichText as PayloadRichText,
} from '@payloadcms/richtext-lexical/react'

import type {
  SerializedEditorState,
} from '@payloadcms/richtext-lexical/lexical'

type CMSRichTextProps = {
  data?: SerializedEditorState | string | null
  className?: string
  variant?: 'body' | 'poem'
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
    return (
      <div
        className={`${variantClass} ${className}`}
        style={{ whiteSpace: 'pre-wrap' }}
      >
        {data}
      </div>
    )
  }

  return (
    <div className={`${variantClass} ${className}`}>
      <PayloadRichText data={data as SerializedEditorState} />
    </div>
  )
}
