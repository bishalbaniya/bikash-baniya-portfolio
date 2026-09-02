import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })
dotenv.config()

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function seedProfileAndSettings() {
  console.log('Seeding Profile...')
  const profilePayload = {
    id: 1,
    full_name: 'Bikash Baniya',
    short_name: 'Bikash',
    introduction: 'A quiet digital memory archive of poems, journey milestones, photographs, and journal reflections.',
    biography: 'A comprehensive digital memoir exploring the thresholds of leaving home, discovering poetry, and chronicling life between Nepal and South Korea.',
    birth_place: 'Manahari, Nepal',
    location: 'South Korea',
    current_chapter_label: 'South Korea',
    current_chapter_description: 'Continuing undergraduate studies',
    social_links: [
      { platform: 'Instagram', url: '#' },
      { platform: 'Twitter', url: '#' }
    ]
  }

  const { error: profileError } = await supabase.from('profile').upsert(profilePayload)
  if (profileError) {
    console.error('Error seeding profile:', profileError)
  } else {
    console.log('Profile seeded successfully.')
  }

  console.log('Seeding Settings...')
  const settingsPayload = {
    id: 1,
    site_title: 'Bikash Baniya',
    site_description: 'A digital memoir and poetry archive.',
    background_music_url: '/audio/ambient/calm-journal.mp3'
  }

  const { error: settingsError } = await supabase.from('site_settings').upsert(settingsPayload)
  if (settingsError) {
    console.error('Error seeding settings:', settingsError)
  } else {
    console.log('Settings seeded successfully.')
  }
}

seedProfileAndSettings()
