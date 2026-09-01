import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { jwtVerify } from 'jose'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const token = searchParams.get('token')
  const slug = searchParams.get('slug')
  const collection = searchParams.get('collection')

  if (!token) {
    return new Response('Token is required', { status: 401 })
  }

  try {
    const secret = process.env.PAYLOAD_SECRET || ''
    const secretBuffer = Buffer.from(secret, 'utf-8')

    await jwtVerify(token, secretBuffer)
  } catch {
    return new Response('Invalid token', { status: 401 })
  }

  const { enable } = await draftMode()
  await enable()

  if (slug && collection) {
    const pathMap: Record<string, string> = {
      poems: '/poetry',
      'journey-entries': '/journey',
      'notebook-entries': '/notebook',
      gallery: '/gallery',
    }
    const basePath = pathMap[collection] || `/${collection}`
    redirect(`${basePath}/${slug}`)
  }

  redirect('/')
}
