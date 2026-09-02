import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config()

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY")
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

function placeholderImage(width = 600, height = 400, label = "Temporary image") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect fill="#D9D6CF" width="${width}" height="${height}"/>
    <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#646B73" font-family="system-ui, sans-serif" font-size="14">${label}</text>
  </svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const journeyEntries = [
  { chapter: 'manahari', title: 'Manahari', slug: 'manahari', year: 'Early years', short_story: 'The earliest chapters were shaped by familiar roads, classrooms, and the routines of home.', full_story: 'The earliest chapters were shaped by familiar roads, classrooms, and the routines of home.', location: 'Manahari, Nepal', cover_image: placeholderImage(800, 600, "Manahari"), display_order: 1, is_featured: true },
  { chapter: 'school-years', title: 'School Years', slug: 'school-years', year: 'School', short_story: 'School years were less about a single milestone and more about learning how curiosity grows.', full_story: 'School years were less about a single milestone and more about learning how curiosity grows.', location: 'Manahari, Nepal', cover_image: placeholderImage(800, 600, "School"), display_order: 2, is_featured: true },
  { chapter: 'growing-years', title: 'SEE', slug: 'see', year: 'SEE', short_story: 'An important academic transition, but only one part of a much longer journey.', full_story: 'An important academic transition, but only one part of a much longer journey.', location: 'Manahari, Nepal', cover_image: placeholderImage(800, 600, "SEE"), display_order: 3, is_featured: true },
  { chapter: 'growing-years', title: '+2', slug: 'plus-two', year: '+2', short_story: 'The world began to feel a little wider, and the questions became different.', full_story: 'The world began to feel a little wider, and the questions became different.', location: 'Manahari, Nepal', cover_image: placeholderImage(800, 600, "+2"), display_order: 4, is_featured: true },
  { chapter: 'leaving-home', title: 'Leaving Home', slug: 'leaving-home', year: 'Leaving Home', short_story: 'Eventually the journey moved beyond the places that had always felt familiar.', full_story: 'Eventually the journey moved beyond the places that had always felt familiar.', location: 'Manahari, Nepal', cover_image: placeholderImage(800, 600, "Leaving Home"), display_order: 5, is_featured: true },
  { chapter: 'south-korea', title: 'South Korea', slug: 'south-korea', year: 'Korea', short_story: 'A different language, pace, and environment became part of everyday life.', full_story: 'A different language, pace, and environment became part of everyday life.', location: 'South Korea', cover_image: placeholderImage(800, 600, "South Korea"), display_order: 6, is_featured: true },
  { chapter: 'still-writing', title: 'Current Studies', slug: 'current-studies', year: 'Current', short_story: 'The chapter is still unfolding.', full_story: 'The chapter is still unfolding.', location: 'South Korea', cover_image: placeholderImage(800, 600, "Current Studies"), display_order: 7, is_featured: true }
]

const poems = [
  { title: 'The Road Back', slug: 'the-road-back', language: 'en', poem_type: 'poem', first_line: 'Every road leads somewhere,\nand somewhere is always a place\nyou once called home.', full_poem: 'Every road leads somewhere,\nand somewhere is always a place\nyou once called home.\n\nThe dust remembers footsteps\neven when the feet forget.\nThe river still carries the same song.\n\nI left before I knew\nleaving had a name.\nNow every arrival\nfeels like a kind of return.', written_at: '2021', written_location: 'Manahari', homepage_featured: true, display_order: 1 },
  { title: 'Ghazal of Belonging', slug: 'ghazal-of-belonging', language: 'en', poem_type: 'ghazal', first_line: 'I carry two languages the way a river carries\nboth the mountain and the sea.', full_poem: 'I carry two languages the way a river carries\nboth the mountain and the sea.\n\nOne tongue speaks the name of home,\nthe other learns new words for belonging.\n\nSometimes I translate myself\nbefore I can be understood.\n\nIn the silence between languages\nI am most fully myself.', written_at: '2022', written_location: 'South Korea', homepage_featured: true, display_order: 2 },
  { title: 'Small Distances', slug: 'small-distances', language: 'en', poem_type: 'poem', first_line: 'Distance is not measured in kilometers.\nIt is measured in the pauses\nbetween phone calls home.', full_poem: 'Distance is not measured in kilometers.\nIt is measured in the pauses\nbetween phone calls home.\n\nIn the way a familiar song\nsounds different in a foreign room.\nIn the weight of a timezone\nbetween your morning and theirs.\n\nYou learn to love in delay.\nYou learn the geography of longing.', written_at: '2022', written_location: 'Seoul', homepage_featured: true, display_order: 3 },
  { title: 'Before the Chapter Closes', slug: 'before-the-chapter-closes', language: 'en', poem_type: 'poem', first_line: 'Every ending is a door\nleft slightly open.', full_poem: 'Every ending is a door\nleft slightly open.\n\nI do not know what the next page holds.\nI only know the pen is still moving\nand the ink has not run out.\n\nWhat a strange gift\nto be mid-sentence\nin your own story.', written_at: '2023', homepage_featured: false, display_order: 4 },
  { title: 'Ghazal of the Threshold', slug: 'ghazal-of-the-threshold', language: 'en', poem_type: 'ghazal', first_line: 'There is a courage in leaving\nthat no one warns you about.', full_poem: 'There is a courage in leaving\nthat no one warns you about.\n\nYou pack what you can carry\nand leave the rest to memory.\n\nThe threshold does not care\nwhether you are ready.\n\nYou step forward anyway.\nThat is the whole of it.', written_at: '2019', written_location: 'Manahari', homepage_featured: false, display_order: 5 }
]

const memories = [
  { title: 'Manahari', location: 'Manahari', category: 'manahari', description: 'Temporary image for layout testing.', image: placeholderImage(600, 800, "Manahari"), is_featured: true, display_order: 1 },
  { title: 'School', location: 'Manahari', category: 'school', description: 'Temporary image for layout testing.', image: placeholderImage(800, 600, "School"), is_featured: true, display_order: 2 },
  { title: 'Ordinary Day', location: 'Manahari', category: 'places', description: 'Gallery composition placeholder.', image: placeholderImage(800, 600, "Ordinary Day"), is_featured: true, display_order: 3 },
  { title: 'South Korea', location: 'South Korea', category: 'korea', description: 'Temporary image for layout testing.', image: placeholderImage(800, 600, "South Korea"), is_featured: true, display_order: 4 },
  { title: 'Friends', location: 'South Korea', category: 'friends', description: 'Gallery composition placeholder.', image: placeholderImage(600, 800, "Friends"), is_featured: true, display_order: 5 },
  { title: 'Ordinary Days', location: 'Manahari', category: 'places', description: 'Temporary image for layout testing.', image: placeholderImage(600, 900, "Ordinary Days"), is_featured: true, display_order: 6 }
]

const notebookEntries = [
  { title: 'Observation I', slug: 'observation-i', content: 'Some days are remembered because nothing extraordinary happened.', language: 'en', date: '2024-01-15', location: 'Manahari', is_featured: true },
  { title: 'Observation II', slug: 'observation-ii', content: 'A place changes slowly when you begin to call it familiar.', language: 'en', date: '2024-03-10', location: 'South Korea', is_featured: true },
  { title: 'Observation III', slug: 'observation-iii', content: 'Distance has a way of making small memories feel larger.', language: 'en', date: '2024-06-22', location: 'South Korea', is_featured: true }
]

async function seed() {
  console.log('Seeding Journey Entries...')
  for (const entry of journeyEntries) {
    const { data } = await supabase.from('journey').select('slug').eq('slug', entry.slug)
    if (!data || data.length === 0) await supabase.from('journey').insert([entry])
  }

  console.log('Seeding Poems...')
  for (const poem of poems) {
    const { data } = await supabase.from('poems').select('slug').eq('slug', poem.slug)
    if (!data || data.length === 0) await supabase.from('poems').insert([poem])
  }

  console.log('Seeding Memories...')
  for (const memory of memories) {
    const { data } = await supabase.from('memories').select('title').eq('title', memory.title)
    if (!data || data.length === 0) await supabase.from('memories').insert([memory])
  }

  console.log('Seeding Notebook Entries...')
  for (const entry of notebookEntries) {
    const { data } = await supabase.from('notebook').select('slug').eq('slug', entry.slug)
    if (!data || data.length === 0) await supabase.from('notebook').insert([entry])
  }

  console.log('Seeding complete!')
}

seed().catch(console.error)
