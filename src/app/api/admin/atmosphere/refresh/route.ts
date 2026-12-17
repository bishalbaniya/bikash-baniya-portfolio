import { respond } from '../../respond'
import { environment } from '@/lib/atmosphere/store'
export function POST(request: Request) {
  return respond(request, (id) => environment(id, false, true))
}
