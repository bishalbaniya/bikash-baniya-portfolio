import { isAdmin } from '@/lib/supabase/server'
import { config, type Config } from '@/lib/atmosphere/climate'

export async function respond(request: Request, action: (id: number, settings?: Config) => Promise<unknown>) {
  const error = (status: number, message: string) => Response.json({ error: message }, { status })
  if (!(await isAdmin())) return error(403, 'Administrator access required')
  let id = 0,
    settings
  if (request.method !== 'GET') {
    if (request.headers.get('content-type')?.split(';')[0] !== 'application/json')
      return error(415, 'Expected JSON')
    try {
      const body = await request.json()
      if (!Number.isSafeInteger(body.id) || body.id <= 0) throw Error()
      id = body.id
      if (body.settings !== undefined || request.method === 'PATCH') settings = config(body.settings)
    } catch {
      return error(400, 'Invalid city or settings')
    }
  }
  try {
    return Response.json(await action(id, settings), { headers: { 'Cache-Control': 'private, no-store' } })
  } catch {
    return error(503, 'Could not load or save the environment. Retry later.')
  }
}
