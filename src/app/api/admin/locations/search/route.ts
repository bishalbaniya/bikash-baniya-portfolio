import { respond } from '../../respond'
import { search } from '@/lib/atmosphere/provider'
export function GET(request: Request) {
  const q = new URL(request.url).searchParams.get('q')?.trim() ?? ''
  if (q.length < 2 || q.length > 90) return Response.json({ error: 'Enter a city name' }, { status: 400 })
  return respond(request, () => search(q))
}
