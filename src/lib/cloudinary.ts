import 'server-only'
import { v2 as cloudinary, type UploadApiResponse } from 'cloudinary'

// Configure Cloudinary server-side
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

export { cloudinary }
export { CLOUDINARY_FOLDERS, type CloudinaryFolderKey } from './cloudinary-constants'

export interface CloudinaryUploadOptions {
  folder?: string
  tags?: string[]
  transformation?: Array<Record<string, unknown>>
  resourceType?: 'image' | 'video' | 'raw' | 'auto'
}

/**
 * Upload a buffer or data URI to Cloudinary with WebP conversion, auto compression, and responsive optimization
 */
export async function uploadImageToCloudinary(
  fileBuffer: Buffer | string,
  options: CloudinaryUploadOptions = {},
): Promise<{
  url: string
  public_id: string
  format: string
  width: number
  height: number
  duration?: number
}> {
  const { folder = 'bikash-website/memories', tags = ['bikash-website'], resourceType = 'auto' } = options

  const isAudioOrVideo = resourceType === 'video' || resourceType === 'raw'

  return new Promise((resolve, reject) => {
    const uploadOptions: Record<string, unknown> = {
      folder,
      tags,
      resource_type: resourceType,
    }

    if (!isAudioOrVideo) {
      uploadOptions.format = 'webp'
      uploadOptions.quality = 'auto:good'
      uploadOptions.fetch_format = 'auto'
      uploadOptions.transformation = [
        { quality: 'auto:good', fetch_format: 'auto' },
        ...(options.transformation || []),
      ]
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, result?: UploadApiResponse) => {
        if (error || !result) {
          return reject(error || new Error('Upload to Cloudinary failed'))
        }
        resolve({
          url: result.secure_url,
          public_id: result.public_id,
          format: result.format || 'unknown',
          width: result.width || 0,
          height: result.height || 0,
          duration: result.duration,
        })
      },
    )

    if (typeof fileBuffer === 'string') {
      cloudinary.uploader
        .upload(fileBuffer, uploadOptions)
        .then((result) => {
          resolve({
            url: result.secure_url,
            public_id: result.public_id,
            format: result.format || 'unknown',
            width: result.width || 0,
            height: result.height || 0,
            duration: result.duration,
          })
        })
        .catch(reject)
    } else {
      uploadStream.end(fileBuffer)
    }
  })
}

/**
 * Extracts the Cloudinary public_id from a full Cloudinary URL.
 */
export function extractCloudinaryPublicId(url: string): string | null {
  if (!url || typeof url !== 'string' || !url.includes('cloudinary.com')) return null
  try {
    const parts = url.split('/upload/')
    if (parts.length < 2) return null

    // Grab everything after /upload/
    const afterUpload = parts[1]
    const segments = afterUpload.split('/')

    // Filter out version numbers (v1234567) and transformation parameters (containing comma or underscore like c_fill,w_300)
    const filteredSegments = segments.filter(
      (seg) =>
        !/^v\d+$/.test(seg) &&
        !seg.includes(',') &&
        !seg.startsWith('c_') &&
        !seg.startsWith('f_') &&
        !seg.startsWith('q_'),
    )

    if (filteredSegments.length === 0) return null
    const fullPathWithExt = filteredSegments.join('/')
    // Remove the file extension
    const publicId = fullPathWithExt.replace(/\.[^/.]+$/, '')
    return publicId || null
  } catch {
    return null
  }
}

/**
 * Deletes an image or media asset from Cloudinary using URL or public_id.
 */
export async function deleteImageFromCloudinary(
  publicIdOrUrl: string,
  resourceType: 'image' | 'video' | 'raw' = 'image',
): Promise<{ success: boolean; result?: unknown; error?: string }> {
  if (!publicIdOrUrl) return { success: false, error: 'Empty identifier provided' }

  const publicId = publicIdOrUrl.includes('cloudinary.com')
    ? extractCloudinaryPublicId(publicIdOrUrl)
    : publicIdOrUrl

  if (!publicId) {
    return { success: false, error: 'Could not extract valid public_id from URL' }
  }

  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
      invalidate: true,
    })
    return { success: result.result === 'ok', result }
  } catch (err: unknown) {
    console.error('[Cloudinary delete error]:', err)
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Cloudinary deletion failed',
    }
  }
}
