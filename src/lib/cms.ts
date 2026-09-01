import { getPayload } from 'payload'
import config from '@payload-config'
import type { Payload } from 'payload'
import type { Config } from '../../payload-types'
import { draftMode } from 'next/headers'

type GlobalSlug = Extract<keyof Config['globals'], string>

let payloadPromise: Promise<Payload> | null = null

async function getPayloadClient() {
  if (!payloadPromise) {
    payloadPromise = getPayload({ config })
  }
  return payloadPromise
}

export async function getCachedGlobal<T>(slug: GlobalSlug) {
  try {
    const payload = await getPayloadClient()
    const { isEnabled } = await draftMode()
    const result = await payload.findGlobal({ slug, depth: 2, draft: isEnabled })
    return result as T
  } catch (error) {
    console.error(`Failed to fetch global "${slug}":`, error)
    return null
  }
}

export async function getCachedCollection<T>(
  collection: string,
  where?: Parameters<Payload['find']>[0]['where'],
  limit = 100,
  sort = 'displayOrder',
) {
  try {
    const payload = await getPayloadClient()
    const { isEnabled } = await draftMode()
    const result = await payload.find({
      collection: collection as Parameters<Payload['find']>[0]['collection'],
      where: where as Parameters<Payload['find']>[0]['where'] || {},
      limit: limit as Parameters<Payload['find']>[0]['limit'],
      sort: sort as Parameters<Payload['find']>[0]['sort'],
      depth: 2,
      draft: isEnabled,
    })
    return {
      docs: result.docs as T[],
      totalDocs: result.totalDocs,
    }
  } catch (error) {
    console.error(`Failed to fetch collection "${collection}":`, error)
    return { docs: [] as T[], totalDocs: 0 }
  }
}

export async function findBySlug<T>(collection: string, slug: string) {
  try {
    const payload = await getPayloadClient()
    const { isEnabled } = await draftMode()
    const result = await payload.find({
      collection: collection as Parameters<Payload['find']>[0]['collection'],
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 2,
      draft: isEnabled,
    })
    return (result.docs[0] || null) as T | null
  } catch (error) {
    console.error(`Failed to find ${collection} by slug "${slug}":`, error)
    return null
  }
}

export type Cms = {
  global: typeof getCachedGlobal
  collection: typeof getCachedCollection
  findBySlug: typeof findBySlug
}

export const cms = {
  global: getCachedGlobal,
  collection: getCachedCollection,
  findBySlug,
} satisfies Cms
