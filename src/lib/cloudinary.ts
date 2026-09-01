import { v2 as cloudinary, type UploadApiResponse } from 'cloudinary'

// Configure Cloudinary server-side
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

export { cloudinary }

export interface CloudinaryUploadOptions {
  folder?: string
  tags?: string[]
  transformation?: Array<Record<string, unknown>>
}

/**
 * Upload a buffer or data URI to Cloudinary with WebP conversion, auto compression, and responsive optimization
 */
export async function uploadImageToCloudinary(
  fileBuffer: Buffer | string,
  options: CloudinaryUploadOptions = {}
): Promise<{ url: string; public_id: string; format: string; width: number; height: number }> {
  const { folder = 'bikash-journey', tags = ['journey-site'] } = options

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        tags,
        format: 'webp',
        quality: 'auto:good',
        fetch_format: 'auto',
        transformation: [
          { quality: 'auto:good', fetch_format: 'auto' },
          ...(options.transformation || []),
        ],
      },
      (error, result?: UploadApiResponse) => {
        if (error || !result) {
          return reject(error || new Error('Upload to Cloudinary failed'))
        }
        resolve({
          url: result.secure_url,
          public_id: result.public_id,
          format: result.format,
          width: result.width,
          height: result.height,
        })
      }
    )

    if (typeof fileBuffer === 'string') {
      // If it's a data URI or base64 string
      cloudinary.uploader
        .upload(fileBuffer, {
          folder,
          tags,
          format: 'webp',
          quality: 'auto:good',
          fetch_format: 'auto',
        })
        .then((result) => {
          resolve({
            url: result.secure_url,
            public_id: result.public_id,
            format: result.format,
            width: result.width,
            height: result.height,
          })
        })
        .catch(reject)
    } else {
      uploadStream.end(fileBuffer)
    }
  })
}
