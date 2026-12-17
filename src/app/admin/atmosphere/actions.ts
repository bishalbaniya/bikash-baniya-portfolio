'use server'
import { isAdmin } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { publishSettings } from '@/lib/atmosphere/publish'
import { type Config, config } from '@/lib/atmosphere/climate'
import { search } from '@/lib/atmosphere/provider'
import { environment, live } from '@/lib/atmosphere/store'
async function authorize() {
  if (!(await isAdmin())) throw Error('Administrator access required')
}
export async function cities(q: string) {
  await authorize()
  return search(q)
}
export async function selectCity(id: number) {
  await authorize()
  return environment(id, true)
}
export async function initial() {
  await authorize()
  const { data } = await createAdminClient()
    .from('atmosphere_draft')
    .select('*')
    .eq('id', 1)
    .maybeSingle()
    .throwOnError()
  return data ? { ...(await environment(data.location_id)), settings: config(data.config) } : live()
}
export async function save(id: number, raw: Config, publish: boolean) {
  await authorize()
  return publishSettings(id, raw, publish)
}
export async function refresh(id: number) {
  await authorize()
  return environment(id, false, true)
}
