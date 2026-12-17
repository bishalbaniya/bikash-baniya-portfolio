import { live } from '@/lib/atmosphere/store'
export async function GET() {
  try {
    return Response.json(await live(), { headers: { 'Cache-Control': 'public, max-age=30, s-maxage=60' } })
  } catch {
    return Response.json(null, { status: 503 })
  }
}
