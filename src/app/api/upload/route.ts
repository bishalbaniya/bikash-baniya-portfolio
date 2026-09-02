import { NextRequest, NextResponse } from 'next/server'
import { uploadImageToCloudinary, deleteImageFromCloudinary } from '@/lib/cloudinary'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    // Optional: if Supabase is configured and has users, enforce auth
    const isSupabaseConfigured =
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')

    if (isSupabaseConfigured && !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const folder = (formData.get('folder') as string) || 'bikash-website/memories'

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const isImage = file.type.startsWith('image/')
    const isAudio = file.type.startsWith('audio/') || file.name.endsWith('.mp3') || file.name.endsWith('.wav') || file.name.endsWith('.m4a')

    if (!isImage && !isAudio) {
      return NextResponse.json({ error: 'Only image or audio files are allowed' }, { status: 400 })
    }

    // Convert file to Buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Upload to Cloudinary with WebP conversion & auto-optimization
    const result = await uploadImageToCloudinary(buffer, {
      folder,
      resourceType: isAudio ? 'video' : 'image',
    })

    return NextResponse.json({
      success: true,
      url: result.url,
      publicId: result.public_id,
      format: result.format,
      width: result.width,
      height: result.height,
      duration: result.duration,
    })
  } catch (error: unknown) {
    console.error('[API /api/upload] Error uploading media:', error)
    const message = error instanceof Error ? error.message : 'Internal Server Error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const isSupabaseConfigured =
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')

    if (isSupabaseConfigured && !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const targetUrl = body.url || body.publicId

    if (!targetUrl) {
      return NextResponse.json({ error: 'No url or publicId provided' }, { status: 400 })
    }

    const resourceType = body.resourceType || (targetUrl.includes('/video/') ? 'video' : 'image')
    const result = await deleteImageFromCloudinary(targetUrl, resourceType)

    return NextResponse.json(result)
  } catch (error: unknown) {
    console.error('[API /api/upload DELETE] Error deleting media:', error)
    const message = error instanceof Error ? error.message : 'Internal Server Error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
