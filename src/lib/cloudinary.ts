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
  options: CloudinaryUploadOptions = {}
): Promise<{ url: string; public_id: string; format: string; width: number; height: number; duration?: number }> {
  const {
    folder = 'bikash-website/memories',
    tags = ['bikash-website'],
    resourceType = 'auto',
  } = options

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
      }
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
