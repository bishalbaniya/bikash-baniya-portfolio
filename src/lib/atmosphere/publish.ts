import 'server-only'
import { createAdminClient } from '../supabase/admin'
import { revalidatePath } from 'next/cache'
import { type Config, config } from './climate'
import { environment } from './store'

export async function publishSettings(id: number, raw: Config, publish: boolean) {
  const settings = config(raw)
  const env = await environment(id)
  const db = createAdminClient()
  await db.from('atmosphere_draft').upsert({ id: 1, location_id: id, config: settings }).throwOnError()
  if (publish === true) {
    await db
      .from('site_settings')
      .update({ active_location: id, atmosphere: settings })
      .eq('id', 1)
      .select('id')
      .single()
      .throwOnError()
    revalidatePath('/', 'layout')
    revalidatePath('/api/atmosphere')
  }
  return { ...env, settings }
}
