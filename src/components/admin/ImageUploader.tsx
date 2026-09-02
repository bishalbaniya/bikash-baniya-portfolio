'use client'

import React, { useState, useRef } from 'react'
import { SmartImage } from '@/components/media/SmartImage'
import { UploadCloud, X, Loader2 } from 'lucide-react'
import { compressImageToWebP } from '@/lib/image-compression'

interface ImageUploaderProps {
  value?: string | null
  onChange: (url: string) => void
  onRemove?: () => void
  label?: string
  folder?: string
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'auto'
}

export function ImageUploader({
  value,
  onChange,
  onRemove,
  label = 'Image',
  folder = 'bikash-journey',
  aspectRatio = 'auto',
}: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    await uploadFile(file)
  }

  const uploadFile = async (file: File) => {
    setIsUploading(true)
    setError(null)
    const oldUrl = value

    try {
      // Automatically compress to WebP format with balanced quality & reduced size
      const optimizedFile = await compressImageToWebP(file)

      const formData = new FormData()
      formData.append('file', optimizedFile)
      formData.append('folder', folder)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Upload failed')
      }

      onChange(data.url)

      // When replacing an existing image, remove the previous image from Cloudinary
      if (oldUrl && typeof oldUrl === 'string' && oldUrl !== data.url && oldUrl.includes('cloudinary.com')) {
        fetch('/api/upload', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: oldUrl }),
        }).catch((err) => console.warn('Old image delete note:', err))
      }
    } catch (err: unknown) {
      console.error('Image upload failed:', err)
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setIsUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleRemove = () => {
    const oldUrl = value
    if (onRemove) onRemove()
    else onChange('')

    // When an image is removed, delete it from Cloudinary
    if (oldUrl && typeof oldUrl === 'string' && oldUrl.includes('cloudinary.com')) {
      fetch('/api/upload', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: oldUrl }),
      }).catch((err) => console.warn('Cloudinary delete note:', err))
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      uploadFile(file)
    }
  }

  const aspectClasses = {
    square: 'aspect-square max-w-[200px]',
    portrait: 'aspect-[4/5] max-w-[240px]',
    landscape: 'aspect-[16/9] max-w-[360px]',
    auto: 'min-h-[140px] max-w-[360px]',
  }

  return (
    <div className="space-y-2">
      {label && <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400">{label}</label>}

      {value ? (
        <div className={`relative overflow-hidden rounded-md border border-neutral-700 bg-neutral-900 ${aspectClasses[aspectRatio]}`}>
          <SmartImage
            src={value}
            alt={label}
            fill
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 text-white backdrop-blur hover:bg-black/90 transition-colors"
            title="Remove image"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="flex cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-neutral-700 bg-neutral-900/60 p-6 text-center transition-all hover:border-neutral-500 hover:bg-neutral-900"
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2 py-4 text-neutral-400">
              <Loader2 className="h-6 w-6 animate-spin text-neutral-200" />
              <span className="text-xs">Uploading to Cloudinary (WebP)...</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 py-2 text-neutral-400">
              <UploadCloud className="h-6 w-6 text-neutral-300" />
              <div className="text-xs text-neutral-300 font-medium">Click to upload or drag & drop</div>
              <span className="text-[11px] text-neutral-500">Supports JPG, PNG, WebP (Converted to WebP)</span>
            </div>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}
