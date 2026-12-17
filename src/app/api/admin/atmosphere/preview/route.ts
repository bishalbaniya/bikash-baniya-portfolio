import { respond } from '../../respond'
import { environment } from '@/lib/atmosphere/store'
export function POST(request: Request) {
  return respond(request, async (id, settings) => {
    const env = await environment(id, true)
    return { ...env, settings: settings ?? env.settings }
  })
}
