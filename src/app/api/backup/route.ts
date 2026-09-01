import { NextResponse } from 'next/server'
import { getProfile } from '@/lib/queries/profile'
import { getJourneyEntries } from '@/lib/queries/journey'
import { getPoems } from '@/lib/queries/poems'
import { getMemories } from '@/lib/queries/memories'
import { getNotebookEntries } from '@/lib/queries/notebook'
import { getSiteSettings } from '@/lib/queries/settings'

export async function GET() {
  try {
    const [profile, journey, poems, memories, notebook, settings] = await Promise.all([
      getProfile(),
      getJourneyEntries(),
      getPoems(),
      getMemories(),
      getNotebookEntries(),
      getSiteSettings(),
    ])

    const backupData = {
      archive_name: 'Bikash Baniya Digital Journey & Archive Backup',
      export_timestamp: new Date().toISOString(),
      version: '1.0',
      profile: profile || null,
      journey: journey.docs || [],
      poems: poems.docs || [],
      memories: memories.docs || [],
      notebook: notebook.docs || [],
      settings: settings || null,
    }

    return new NextResponse(JSON.stringify(backupData, null, 2), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="bikash-backup-${new Date().toISOString().slice(0, 10)}.json"`,
      },
    })
  } catch (error: unknown) {
    console.error('[API /api/backup] Error generating backup:', error)
    const message = error instanceof Error ? error.message : 'Internal Server Error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
