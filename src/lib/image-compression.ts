/**
 * Client-side image compression and WebP converter utility.
 * - Converts PNG, JPEG, BMP, and other image formats to WebP.
 * - Caps maximum dimension to 2400px (retina 4K/2K resolution, preserving crisp details).
 * - Uses 0.82 quality ratio (visually lossless while achieving 70%–90% file size reduction).
 * - Gracefully preserves SVGs and non-image files.
 */
export async function compressImageToWebP(
  file: File,
  options: {
    maxDimension?: number
    quality?: number
  } = {}
): Promise<File> {
  const { maxDimension = 2400, quality = 0.82 } = options

  // If not an image or is SVG, don't compress via canvas
  if (!file.type.startsWith('image/') || file.type.includes('svg')) {
    return file
  }

  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        let { width, height } = img

        // Calculate scaled dimensions while preserving aspect ratio
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width)
            width = maxDimension
          } else {
            width = Math.round((width * maxDimension) / height)
            height = maxDimension
          }
        }

        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height

        const ctx = canvas.getContext('2d')
        if (!ctx) {
          return resolve(file)
        }

        // Use high quality image smoothing
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'

        // Draw image onto canvas
        ctx.drawImage(img, 0, 0, width, height)

        // Export to WebP blob
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              return resolve(file)
            }

            const originalName = file.name.replace(/\.[^/.]+$/, '')
            const webpFile = new File([blob], `${originalName}.webp`, {
              type: 'image/webp',
              lastModified: Date.now(),
            })

            resolve(webpFile)
          },
          'image/webp',
          quality
        )
      }

      img.onerror = () => resolve(file)
      img.src = e.target?.result as string
    }

    reader.onerror = () => resolve(file)
    reader.readAsDataURL(file)
  })
}
