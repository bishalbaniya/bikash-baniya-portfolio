/**
 * Seed script for the Bikash Baniya portfolio.
 *
 * Creates:
 * - Admin user
 * - Site settings global
 * - Profile global
 * - Journey entries
 * - Sample poems (Nepali + English)
 * - Gallery items
 * - Notebook entries
 *
 * Media uploads are handled by Payload's Media collection.
 * In development without R2, images fall back to local storage.
 */

import { getPayload } from 'payload'
import config from '../payload.config'

const payload = await getPayload({ config })

async function seed() {
  console.log('Seeding database...')

  await payload.delete({ collection: 'poems', where: {} })
  await payload.delete({ collection: 'journey-entries', where: {} })
  await payload.delete({ collection: 'gallery-items', where: {} })
  await payload.delete({ collection: 'notebook-entries', where: {} })
  await payload.delete({ collection: 'media', where: {} })
  await payload.delete({ collection: 'users', where: {} })

  await payload.create({
    collection: 'users',
    data: {
      name: 'Bikash Baniya',
      email: process.env.SEED_ADMIN_EMAIL || 'admin@bikashbaniya.com',
      password: process.env.SEED_ADMIN_PASSWORD || 'changeme123',
      role: 'admin',
    },
  })
  console.log('Created admin user')

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'Bikash Baniya',
      siteDescription:
        'The personal journey, poetry and photographs of Bikash Baniya — from Manahari through learning, change, and the places in between.',
      featureFlags: {
        customCursor: true,
      },
      seoDefaults: {
        metaTitle: 'Bikash Baniya',
        metaDescription:
          'The personal journey, poetry and photographs of Bikash Baniya — from Manahari through learning, change, and the places in between.',
      },
    },
  })
  console.log('Created site settings')

  await payload.updateGlobal({
    slug: 'profile',
    data: {
      fullName: 'Bikash Baniya',
      shortName: 'Bikash',
      shortIntroduction:
        'I grew up in Manahari and am currently continuing my undergraduate studies in South Korea. This site brings together parts of my journey, writing, photographs, and the small observations collected along the way.',
      biography: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              version: 0,
              text: 'I am Bikash Baniya, originally from Manahari, Makawanpur, Nepal. My journey has been shaped by classrooms, roads, people, and the quiet spaces in between. I write in both Nepali and English, and I carry a camera to remember ordinary days.',
            },
          ],
          direction: null,
          format: '',
          indent: 0,
          version: 0,
        },
      },
      origin: {
        place: 'Manahari, Makawanpur, Nepal',
        school: 'Rastriya Rotary School',
        schoolLocation: 'Manahari-7, Makawanpur',
      },
      currentChapter: {
        label: 'South Korea',
        description:
          'A new rhythm, a different language, and another chapter still being written.',
      },
      socialLinks: [
        {
          platform: 'email',
          label: 'Email',
          url: 'mailto:hello@bikashbaniya.com',
        },
      ],
      contactEmail: 'hello@bikashbaniya.com',
    },
  })
  console.log('Created profile')

  await Promise.all([
    payload.create({
      collection: 'journey-entries',
      data: {
        title: 'Manahari',
        slug: 'manahari',
        chapter: 'manahari',
        entryType: 'memory',
        summary:
          'The earliest chapters were shaped by familiar roads, classrooms, and the routines of home.',
        yearLabel: 'Early years',
        institution: 'Rastriya Rotary School',
        location: 'Manahari, Nepal',
        displayOrder: 1,
        featured: true,
      },
      draft: true,
    }),
    payload.create({
      collection: 'journey-entries',
      data: {
        title: 'School Years',
        slug: 'school-years',
        chapter: 'school-years',
        entryType: 'education',
        summary:
          'School years were less about a single milestone and more about learning how curiosity grows.',
        yearLabel: '2065–2072',
        institution: 'Rastriya Rotary School',
        location: 'Manahari, Nepal',
        displayOrder: 2,
        featured: true,
      },
      draft: true,
    }),
    payload.create({
      collection: 'journey-entries',
      data: {
        title: 'SEE',
        slug: 'see',
        chapter: 'growing-years',
        entryType: 'milestone',
        summary:
          'An important academic transition, but only one part of a much longer journey.',
        yearLabel: '2072',
        institution: 'Rastriya Rotary School',
        location: 'Manahari, Nepal',
        displayOrder: 3,
        featured: true,
      },
      draft: true,
    }),
    payload.create({
      collection: 'journey-entries',
      data: {
        title: '+2',
        slug: 'plus-two',
        chapter: 'growing-years',
        entryType: 'education',
        summary:
          'The world began to feel a little wider, and the questions became different.',
        yearLabel: '2072–2074',
        institution: 'Kathmandu Model College',
        location: 'Kathmandu, Nepal',
        displayOrder: 4,
        featured: true,
      },
      draft: true,
    }),
    payload.create({
      collection: 'journey-entries',
      data: {
        title: 'Leaving Home',
        slug: 'leaving-home',
        chapter: 'leaving-home',
        entryType: 'transition',
        summary:
          'Eventually the journey moved beyond the places that had always felt familiar.',
        yearLabel: '2074',
        location: 'Kathmandu, Nepal',
        displayOrder: 5,
        featured: true,
      },
      draft: true,
    }),
    payload.create({
      collection: 'journey-entries',
      data: {
        title: 'South Korea',
        slug: 'south-korea',
        chapter: 'south-korea',
        entryType: 'transition',
        summary:
          'A different language, pace, and environment became part of everyday life.',
        yearLabel: '2075–Present',
        location: 'South Korea',
        displayOrder: 6,
        featured: true,
      },
      draft: true,
    }),
    payload.create({
      collection: 'journey-entries',
      data: {
        title: 'Current Studies',
        slug: 'current-studies',
        chapter: 'still-writing',
        entryType: 'education',
        summary: 'The chapter is still unfolding.',
        yearLabel: 'Current',
        location: 'South Korea',
        displayOrder: 7,
        featured: true,
      },
      draft: true,
    }),
  ])
  console.log('Created journey entries')

  await payload.create({
    collection: 'poems',
    data: {
      title: 'मनाहारी',
      slug: 'manahari',
      poemType: 'poem',
      language: 'ne',
      excerpt: 'घरको छाना, मा बाच्छेको आवाज़...',
      writtenLocation: 'Manahari',
      body: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              version: 0,
              text: 'मनाहारीको घाँसको मैदानमा\nबिरुवाहरूले बोकेका सपनाहरू\nकोशीको किनारमा\nम बाँच्दैछु —',
            },
            {
              type: 'paragraph',
              version: 0,
              text: 'कुनै मानिसले सोच्दैन\nकि यो सानो ठाउँले\nकति ठूलो सारांश बुझाउँछ\nआफैंमा।',
            },
          ],
          direction: null,
          format: '',
          indent: 0,
          version: 0,
        },
      },
      featured: true,
      featuredOrder: 1,
    },
    draft: true,
  })

  await payload.create({
    collection: 'poems',
    data: {
      title: 'Lines in Transit',
      slug: 'lines-in-transit',
      poemType: 'poem',
      language: 'en',
      excerpt: 'Between two stations, the city begins to hum differently.',
      writtenLocation: 'Seoul, South Korea',
      body: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              version: 0,
              text: 'Between two stations, the city begins to hum differently.\nThe characters on the signs I still cannot fully read\nbecome a kind of music.\n',
            },
            {
              type: 'paragraph',
              version: 0,
              text: 'I carry the weight of a name\nthat locals pronounce with ease\nwhile I practice its syllables\nlike a prayer I have not yet memorized.',
            },
          ],
          direction: null,
          format: '',
          indent: 0,
          version: 0,
        },
      },
      featured: true,
      featuredOrder: 2,
    },
    draft: true,
  })

  await payload.create({
    collection: 'poems',
    data: {
      title: 'गजल — आधा सपना',
      slug: 'aadi-sapana',
      poemType: 'ghazal',
      language: 'ne',
      excerpt: 'आधा सपना बाँचेर आधा सपना बोकेर...',
      writtenLocation: 'Manahari',
      body: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              version: 0,
              text: 'आधा सपना बाँचेर आधा सपना बोकेर\nमनाहारीको बाटोमा बसेको छु —\n',
            },
            {
              type: 'paragraph',
              version: 0,
              text: 'यादहरूको किताब खारिको झल्किन्छ\nपानीको बाटोमा बसेर सपनाहरू सुनाउँछु।',
            },
          ],
          direction: null,
          format: '',
          indent: 0,
          version: 0,
        },
      },
      featured: false,
      featuredOrder: 0,
    },
    draft: true,
  })

  await payload.create({
    collection: 'poems',
    data: {
      title: 'Stillness in Translation',
      slug: 'stillness-in-translation',
      poemType: 'poem',
      language: 'mixed',
      excerpt: 'The gap between what I mean and what I say grows wider each day.',
      writtenLocation: 'South Korea',
      body: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              version: 0,
              text: 'The gap between what I mean and what I say\ngrows wider each day.\n\nकागजमा लेख्दा मात्र होइन,\nबोल्दा पनि उहि खाँचो लाग्दछ —\n',
            },
            {
              type: 'paragraph',
              version: 0,
              text: 'And so I learn to live\nbetween two languages,\ntwo silences,\ntwo ways of being alone.',
            },
          ],
          direction: null,
          format: '',
          indent: 0,
          version: 0,
        },
      },
      featured: true,
      featuredOrder: 3,
    },
    draft: true,
  })
  console.log('Created poems')

  await Promise.all([
    payload.create({
      collection: 'gallery-items',
      data: {
        title: 'Morning in Manahari',
        category: 'manahari',
        location: 'Manahari, Nepal',
        caption: 'The valley woke up the same way it always had.',
        featured: true,
        displayOrder: 1,
      },
      draft: true,
    }),
    payload.create({
      collection: 'gallery-items',
      data: {
        title: 'School Gate',
        category: 'school',
        location: 'Manahari, Nepal',
        caption: 'Where so many afternoons began and ended.',
        featured: true,
        displayOrder: 2,
      },
      draft: true,
    }),
    payload.create({
      collection: 'gallery-items',
      data: {
        title: 'Kathmandu Streets',
        category: 'places',
        location: 'Kathmandu, Nepal',
        caption: 'The city never stopped moving, even when I did.',
        featured: true,
        displayOrder: 3,
      },
      draft: true,
    }),
    payload.create({
      collection: 'gallery-items',
      data: {
        title: 'Seoul Autumn',
        category: 'korea',
        location: 'Seoul, South Korea',
        caption: 'A different kind of quiet in a foreign season.',
        featured: true,
        displayOrder: 4,
      },
      draft: true,
    }),
    payload.create({
      collection: 'gallery-items',
      data: {
        title: 'With Friends',
        category: 'friends',
        location: 'Kathmandu, Nepal',
        caption: 'Some conversations stay with you longer than others.',
        featured: true,
        displayOrder: 5,
      },
      draft: true,
    }),
    payload.create({
      collection: 'gallery-items',
      data: {
        title: 'Ordinary Day',
        category: 'ordinary-days',
        location: 'Manahari, Nepal',
        caption: 'Nothing special happened, which is exactly what made it special.',
        featured: true,
        displayOrder: 6,
      },
      draft: true,
    }),
  ])
  console.log('Created gallery items')

  await Promise.all([
    payload.create({
      collection: 'notebook-entries',
      data: {
        title: 'The Weight of a Name',
        slug: 'weight-of-a-name',
        content: 'In Korean, my name takes a different shape. Sometimes I think it sounds more like a question than an answer. Other times, it sounds like home.',
        language: 'en',
        entryDate: '2024-01-15',
        location: 'Seoul, South Korea',
        featured: true,
      },
      draft: true,
    }),
    payload.create({
      collection: 'notebook-entries',
      data: {
        title: 'Winter Rice',
        slug: 'winter-rice',
        content: 'The rice we ate in winter always seemed to carry the memory of sunlight from a different season. I never thought about it until I left.',
        language: 'en',
        entryDate: '2024-03-10',
        location: 'Manahari, Nepal',
        featured: true,
      },
      draft: true,
    }),
    payload.create({
      collection: 'notebook-entries',
      data: {
        title: 'अनुवाद',
        slug: 'translation',
        content: 'अंग्रेजी शब्दहरूले नेपाली मनलाई छोएका छन् — कसरी, केन्द्रबिन्दुमा र किन यसरी? कहिलेकाहीँ दुवै भाषाहरू साथैबाँच्नुपर्ने अनिवार्यता।',
        language: 'ne',
        entryDate: '2024-06-22',
        location: 'South Korea',
        featured: true,
      },
      draft: true,
    }),
  ])
  console.log('Created notebook entries')

  console.log('Seed complete.')
  process.exit(0)
}

seed().catch((error) => {
  console.error('Seed failed:', error)
  process.exit(1)
})
