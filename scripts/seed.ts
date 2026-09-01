/**
 * Supabase Seed Script for Bikash's Digital Journey
 * Run with: npx tsx scripts/seed.ts
 */

import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'
import type { JourneyEntry, Poem, NotebookEntry } from '../src/lib/types/database'

dotenv.config()

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey || supabaseUrl.includes('placeholder')) {
  console.log('Skipping Supabase seed (Supabase URL or Key not configured in .env).')
  process.exit(0)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function seed() {
  console.log('🌱 Seeding Supabase database...')

  // 1. Profile
  const { error: profileError } = await supabase.from('profile').upsert({
    id: 1,
    full_name: 'Bikash Baniya',
    short_name: 'Bikash',
    introduction:
      'I grew up in Manahari and am currently continuing my undergraduate studies in South Korea. This site brings together parts of my journey, writing, photographs, and the small observations collected along the way.',
    biography:
      'I am Bikash Baniya, originally from Manahari, Makawanpur, Nepal. My journey has been shaped by classrooms, roads, people, and the quiet spaces in between. I write in both Nepali and English, and I carry a camera to remember ordinary days.',
    birth_place: 'Manahari, Makawanpur, Nepal',
    location: 'South Korea',
    current_chapter_label: 'South Korea',
    current_chapter_description: 'A new rhythm, a different language, and another chapter still being written.',
    social_links: [
      { platform: 'email', label: 'Email', url: 'mailto:hello@bikashbaniya.com' },
    ],
    contact_email: 'hello@bikashbaniya.com',
  })

  if (profileError) console.error('Error seeding profile:', profileError.message)
  else console.log('✓ Profile seeded')

  // 2. Journey Entries
  const journeyData: Partial<JourneyEntry>[] = [
    {
      title: 'Manahari',
      slug: 'manahari',
      chapter: 'manahari',
      short_story: 'The earliest chapters were shaped by familiar roads, classrooms, and the routines of home.',
      full_story: 'The earliest chapters were shaped by familiar roads, classrooms, and the routines of home.',
      year: 'Early years',
      institution: 'Rastriya Rotary School',
      location: 'Manahari, Nepal',
      display_order: 1,
      is_featured: true,
    },
    {
      title: 'School Years',
      slug: 'school-years',
      chapter: 'school-years',
      short_story: 'School years were less about a single milestone and more about learning how curiosity grows.',
      full_story: 'School years were less about a single milestone and more about learning how curiosity grows.',
      year: '2065–2072',
      institution: 'Rastriya Rotary School',
      location: 'Manahari, Nepal',
      display_order: 2,
      is_featured: true,
    },
    {
      title: 'SEE',
      slug: 'see',
      chapter: 'growing-years',
      short_story: 'An important academic transition, but only one part of a much longer journey.',
      full_story: 'An important academic transition, but only one part of a much longer journey.',
      year: '2072',
      institution: 'Rastriya Rotary School',
      location: 'Manahari, Nepal',
      display_order: 3,
      is_featured: true,
    },
    {
      title: '+2',
      slug: 'plus-two',
      chapter: 'growing-years',
      short_story: 'The world began to feel a little wider, and the questions became different.',
      full_story: 'The world began to feel a little wider, and the questions became different.',
      year: '2072–2074',
      institution: 'Kathmandu Model College',
      location: 'Kathmandu, Nepal',
      display_order: 4,
      is_featured: true,
    },
    {
      title: 'Leaving Home',
      slug: 'leaving-home',
      chapter: 'leaving-home',
      short_story: 'Eventually the journey moved beyond the places that had always felt familiar.',
      full_story: 'Eventually the journey moved beyond the places that had always felt familiar.',
      year: '2074',
      location: 'Kathmandu, Nepal',
      display_order: 5,
      is_featured: true,
    },
    {
      title: 'South Korea',
      slug: 'south-korea',
      chapter: 'south-korea',
      short_story: 'A different language, pace, and environment became part of everyday life.',
      full_story: 'A different language, pace, and environment became part of everyday life.',
      year: '2075–Present',
      location: 'South Korea',
      display_order: 6,
      is_featured: true,
    },
    {
      title: 'Current Studies',
      slug: 'current-studies',
      chapter: 'still-writing',
      short_story: 'The chapter is still unfolding.',
      full_story: 'The chapter is still unfolding.',
      year: 'Current',
      location: 'South Korea',
      display_order: 7,
      is_featured: true,
    },
  ]

  for (const item of journeyData) {
    await supabase.from('journey').upsert(item, { onConflict: 'slug' })
  }
  console.log('✓ Journey entries seeded')

  // 3. Poems
  const poemsData: Partial<Poem>[] = [
    {
      title: 'मनाहारी',
      slug: 'manahari',
      poem_type: 'poem',
      language: 'ne',
      first_line: 'घरको छाना, मा बाच्छेको आवाज़...',
      full_poem: 'मनाहारीको घाँसको मैदानमा\nबिरुवाहरूले बोकेका सपनाहरू\nकोशीको किनारमा\nम बाँच्दैछु —\n\nकुनै मानिसले सोच्दैन\nकि यो सानो ठाउँले\nकति ठूलो सारांश बुझाउँछ\nआफैंमा।',
      written_location: 'Manahari',
      homepage_featured: true,
      display_order: 1,
    },
    {
      title: 'Lines in Transit',
      slug: 'lines-in-transit',
      poem_type: 'poem',
      language: 'en',
      first_line: 'Between two stations, the city begins to hum differently.',
      full_poem: 'Between two stations, the city begins to hum differently.\nThe characters on the signs I still cannot fully read\nbecome a kind of music.\n\nI carry the weight of a name\nthat locals pronounce with ease\nwhile I practice its syllables\nlike a prayer I have not yet memorized.',
      written_location: 'Seoul, South Korea',
      homepage_featured: true,
      display_order: 2,
    },
    {
      title: 'गजल — आधा सपना',
      slug: 'aadi-sapana',
      poem_type: 'ghazal',
      language: 'ne',
      first_line: 'आधा सपना बाँचेर आधा सपना बोकेर...',
      full_poem: 'आधा सपना बाँचेर आधा सपना बोकेर\nमनाहारीको बाटोमा बसेको छु —\n\nयादहरूको किताब खारिको झल्किन्छ\nपानीको बाटोमा बसेर सपनाहरू सुनाउँछु।',
      written_location: 'Manahari',
      homepage_featured: false,
      display_order: 3,
    },
  ]

  for (const poem of poemsData) {
    await supabase.from('poems').upsert(poem, { onConflict: 'slug' })
  }
  console.log('✓ Poems seeded')

  // 4. Notebook Entries
  const notebookData: Partial<NotebookEntry>[] = [
    {
      title: 'The Weight of a Name',
      slug: 'weight-of-a-name',
      content: 'In Korean, my name takes a different shape. Sometimes I think it sounds more like a question than an answer. Other times, it sounds like home.',
      language: 'en',
      date: '2024-01-15',
      location: 'Seoul, South Korea',
      is_featured: true,
    },
    {
      title: 'Winter Rice',
      slug: 'winter-rice',
      content: 'The rice we ate in winter always seemed to carry the memory of sunlight from a different season. I never thought about it until I left.',
      language: 'en',
      date: '2024-03-10',
      location: 'Manahari, Nepal',
      is_featured: true,
    },
    {
      title: 'अनुवाद',
      slug: 'translation',
      content: 'अंग्रेजी शब्दहरूले नेपाली मनलाई छोएका छन् — कसरी, केन्द्रबिन्दुमा र किन यसरी? कहिलेकाहीँ दुवै भाषाहरू साथैबाँच्नुपर्ने अनिवार्यता।',
      language: 'ne',
      date: '2024-06-22',
      location: 'South Korea',
      is_featured: true,
    },
  ]

  for (const entry of notebookData) {
    await supabase.from('notebook').upsert(entry, { onConflict: 'slug' })
  }
  console.log('✓ Notebook entries seeded')

  console.log('✨ Seed complete!')
}

seed().catch((err) => {
  console.error('Seed error:', err)
  process.exit(1)
})
