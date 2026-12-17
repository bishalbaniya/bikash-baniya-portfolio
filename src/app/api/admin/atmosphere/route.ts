import { respond } from '../respond'
import { publishSettings } from '@/lib/atmosphere/publish'
export function PATCH(request: Request) {
  return respond(request, (id, settings) => publishSettings(id, settings!, true))
}
