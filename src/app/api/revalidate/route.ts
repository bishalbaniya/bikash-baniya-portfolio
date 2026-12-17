import { revalidatePath, revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { path, secret } = await request.json()

    if (!process.env.REVALIDATION_SECRET || secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json({ message: 'Invalid secret' }, { status: 401 })
    }

    if (path) {
      revalidatePath(path)
    }
    revalidateTag('journal', { expire: 0 })
    revalidatePath('/', 'layout')

    return NextResponse.json({ revalidated: true, path: path || 'all' })
  } catch {
    return NextResponse.json({ message: 'Error revalidating' }, { status: 500 })
  }
}
