import { seoFields } from '../fields/seoFields'

export const Users = {
  slug: 'users',
  auth: true,
  admin: {
    group: 'Administration',
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Name',
      admin: {
        description: 'Display name for this CMS user.',
      },
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      label: 'Role',
      options: [
        { label: 'Admin', value: 'admin' },
      ],
      admin: {
        description: 'Role determines access level within the CMS.',
      },
    },
  ],
} as const

export const Media = {
  slug: 'media',
  upload: {
    staticDir: 'media',
    format: 'optimized',
    imageSizes: [
      {
        name: 'thumbnail',
        width: 640,
        height: 480,
        crop: 'center',
      },
      {
        name: 'medium',
        width: 1024,
        height: undefined,
        crop: 'center',
      },
      {
        name: 'large',
        width: 1920,
        height: undefined,
        crop: 'center',
      },
    ],
    adminThumbnail: 'thumbnail',
    filesTotalBytes: 5_000_000,
  },
  admin: {
    group: 'Visual Archive',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Alt Text',
      admin: {
        description: 'Describe the image for visitors who cannot see it.',
      },
    },
    {
      name: 'caption',
      type: 'textarea',
      required: false,
      label: 'Caption',
      admin: {
        description: 'Optional caption shown with the image.',
      },
    },
    {
      name: 'location',
      type: 'text',
      required: false,
      label: 'Location',
      admin: {
        description: 'Where the photograph was taken, e.g. "Manahari, Makawanpur" or "Seoul, South Korea".',
      },
    },
    {
      name: 'capturedAt',
      type: 'date',
      required: false,
      label: 'Date Taken',
      admin: {
        description: 'Approximate or actual photograph date.',
      },
    },
    {
      name: 'photographer',
      type: 'text',
      required: false,
      label: 'Photographer',
      admin: {
        description: 'Optional attribution if someone other than Bikash took the photo.',
      },
    },
    {
      name: 'mediaType',
      type: 'select',
      required: true,
      label: 'Media Type',
      defaultValue: 'image',
      options: [
        { label: 'Image', value: 'image' },
        { label: 'Audio', value: 'audio' },
      ],
      admin: {
        description: 'Most uploads will be images. Audio is reserved for future poetry readings.',
      },
    },
    ...seoFields,
  ],
} as const

export const Poems = {
  slug: 'poems',
  admin: {
    group: 'Writing',
    defaultColumns: ['title', 'poemType', 'language', 'featured', 'writtenAt', 'updatedAt'],
    defaultSort: '-updatedAt',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
      admin: {
        description: 'Poem title in Nepali, English, or mixed script.',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'Slug',
      admin: {
        description: 'URL-friendly identifier. You can edit this manually if auto-generation produces an unusable slug.',
      },
    },
    {
      name: 'poemType',
      type: 'select',
      required: true,
      label: 'Poem Type',
      defaultValue: 'poem',
      options: [
        { label: 'कविता (Poem)', value: 'poem' },
        { label: 'गजल (Ghazal)', value: 'ghazal' },
        { label: 'Other', value: 'other' },
      ],
      admin: {
        description: 'Choose the form that best fits this piece.',
      },
    },
    {
      name: 'language',
      type: 'select',
      required: true,
      label: 'Language',
      defaultValue: 'ne',
      options: [
        { label: 'Nepali', value: 'ne' },
        { label: 'English', value: 'en' },
        { label: 'Mixed', value: 'mixed' },
      ],
      admin: {
        description: 'Use the primary language for this poem. Choose "Mixed" only when Devanagari and Latin script are intentionally interwoven.',
      },
    },
    {
      name: 'body',
      type: 'richText',
      required: true,
      label: 'Body',
      admin: {
        description: 'The poem itself. Preserve line breaks and stanza breaks. Avoid using complex formatting.',
      },
    },
    {
      name: 'excerpt',
      type: 'textarea',
      required: false,
      label: 'Short Excerpt',
      admin: {
        description: 'One to three short lines used when previewing this poem elsewhere on the website.',
      },
    },
    {
      type: 'group',
      name: 'fragmentsGroup',
      label: 'Reusable Fragments',
      admin: {
        description: 'Manually selected lines or short portions that can appear creatively throughout the site. These are not auto-generated.',
      },
      fields: [
        {
          name: 'fragments',
          type: 'array',
          required: false,
          label: 'Fragments',
          maxRows: 10,
          fields: [
            {
              name: 'text',
              type: 'textarea',
              required: true,
              label: 'Fragment',
              admin: {
                description: 'The exact line or short passage to reuse.',
              },
            },
            {
              name: 'label',
              type: 'text',
              required: false,
              label: 'Label',
              admin: {
                description: 'For admin organization only, e.g. "Journey transition" or "Home page".',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'writtenAt',
      type: 'date',
      required: false,
      label: 'Written Date',
      admin: {
        description: 'Approximate date the poem was written.',
      },
    },
    {
      name: 'writtenLocation',
      type: 'text',
      required: false,
      label: 'Written In',
      admin: {
        description: 'Where the poem was written, e.g. "Manahari", "Kathmandu", "South Korea".',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Associated Image',
      admin: {
        description: 'Optional image associated with this poem.',
      },
    },
    {
      name: 'audioReading',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Audio Reading',
      admin: {
        description: 'Optional recording of Bikash reading the poem.',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      required: true,
      defaultValue: false,
      label: 'Featured Poem',
      admin: {
        description: 'Allow this poem to appear on the homepage or other featured sections.',
      },
    },
    {
      name: 'featuredOrder',
      type: 'number',
      required: false,
      label: 'Featured Order',
      admin: {
        description: 'Lower numbers appear first when multiple featured poems are displayed.',
      },
    },
    ...seoFields,
  ],
  versions: {
    drafts: true,
    maxPerDoc: 20,
  },
} as const

export const JourneyEntries = {
  slug: 'journey-entries',
  admin: {
    group: 'Journey',
    defaultColumns: ['title', 'chapter', 'yearLabel', 'featured', 'displayOrder', 'updatedAt'],
    defaultSort: 'displayOrder',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
      admin: {
        description: 'e.g. "Rastriya Rotary School", "SEE", "Leaving Home"',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'Slug',
      admin: {
        description: 'URL-friendly identifier. You can edit this manually if auto-generation produces an unusable slug.',
      },
    },
    {
      name: 'chapter',
      type: 'select',
      required: true,
      label: 'Chapter',
      options: [
        { label: 'Manahari', value: 'manahari' },
        { label: 'School Years', value: 'school-years' },
        { label: 'SEE / +2', value: 'growing-years' },
        { label: 'Leaving Home', value: 'leaving-home' },
        { label: 'South Korea', value: 'south-korea' },
        { label: 'Still Writing', value: 'still-writing' },
      ],
      admin: {
        description: 'Narrative grouping. South Korea is a chapter, not an achievement category.',
      },
    },
    {
      name: 'entryType',
      type: 'select',
      required: true,
      label: 'Entry Type',
      options: [
        { label: 'Memory', value: 'memory' },
        { label: 'Education', value: 'education' },
        { label: 'Milestone', value: 'milestone' },
        { label: 'Transition', value: 'transition' },
      ],
      admin: {
        description: 'Categorize the nature of this journey moment.',
      },
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      label: 'Summary',
      admin: {
        description: 'Short description for timeline/list previews.',
      },
    },
    {
      name: 'story',
      type: 'richText',
      required: false,
      label: 'Story',
      admin: {
        description: 'Longer narrative used on Journey pages. Keep formatting simple: paragraphs and emphasis.',
      },
    },
    {
      name: 'yearLabel',
      type: 'text',
      required: false,
      label: 'Year Label',
      admin: {
        description: 'Flexible year or period label, e.g. "2072–2074 SEE" or "2023–Present".',
      },
    },
    {
      name: 'startDate',
      type: 'date',
      required: false,
      label: 'Start Date',
      admin: {
        description: 'Approximate start date for this period.',
      },
    },
    {
      name: 'endDate',
      type: 'date',
      required: false,
      label: 'End Date',
      admin: {
        description: 'Leave blank if this period is ongoing.',
      },
    },
    {
      name: 'institution',
      type: 'text',
      required: false,
      label: 'Institution',
      admin: {
        description: 'e.g. "Rastriya Rotary School"',
      },
    },
    {
      name: 'location',
      type: 'text',
      required: false,
      label: 'Location',
      admin: {
        description: 'Where this chapter took place.',
      },
    },
    {
      type: 'group',
      name: 'academicResult',
      label: 'Academic Result',
      required: false,
      admin: {
        description: 'Supporting context only. Leave empty if not applicable.',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: false,
          label: 'Label',
          admin: {
            description: 'e.g. "SEE GPA", "+2 GPA", "School Rank"',
          },
        },
        {
          name: 'value',
          type: 'text',
          required: false,
          label: 'Value',
          admin: {
            description: 'e.g. "3.95", "Top of Class"',
          },
        },
      ],
    },
    {
      name: 'primaryImage',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Primary Image',
      admin: {
        description: 'Main photograph for this journey entry.',
      },
    },
    {
      name: 'gallery',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      required: false,
      label: 'Gallery Images',
      maxRows: 12,
      admin: {
        description: 'Up to 12 additional photos for this journey entry.',
      },
    },
    {
      name: 'relatedPoem',
      type: 'relationship',
      relationTo: 'poems',
      required: false,
      label: 'Related Poem',
      admin: {
        description: 'Link a poem that reflects this chapter.',
      },
    },
    {
      name: 'quoteOverride',
      type: 'textarea',
      required: false,
      label: 'Journey Quote',
      admin: {
        description: 'Manually written short line or quote for this entry when no poem fragment is appropriate.',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      required: true,
      defaultValue: 100,
      label: 'Display Order',
      admin: {
        description: 'Manual narrative ordering. Lower numbers appear first.',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      required: true,
      defaultValue: false,
      label: 'Featured',
      admin: {
        description: 'Allow this entry to appear on the homepage or featured sections.',
      },
    },
    ...seoFields,
  ],
  versions: {
    drafts: true,
    maxPerDoc: 20,
  },
} as const

export const GalleryItems = {
  slug: 'gallery-items',
  admin: {
    group: 'Visual Archive',
    defaultColumns: ['title', 'category', 'location', 'featured', 'displayOrder'],
    defaultSort: 'displayOrder',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: false,
      label: 'Title',
      admin: {
        description: 'Optional. Some memories do not need a formal title.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Image',
      admin: {
        description: 'Primary photograph for this gallery item.',
      },
    },
    {
      name: 'caption',
      type: 'textarea',
      required: false,
      label: 'Caption',
      admin: {
        description: 'Optional description shown with the image.',
      },
    },
    {
      name: 'location',
      type: 'text',
      required: false,
      label: 'Location',
      admin: {
        description: 'Where the photograph was taken.',
      },
    },
    {
      name: 'capturedAt',
      type: 'date',
      required: false,
      label: 'Date Taken',
      admin: {
        description: 'Approximate or actual photograph date.',
      },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      label: 'Category',
      options: [
        { label: 'Manahari', value: 'manahari' },
        { label: 'School', value: 'school' },
        { label: 'Family', value: 'family' },
        { label: 'Friends', value: 'friends' },
        { label: 'South Korea', value: 'korea' },
        { label: 'Places', value: 'places' },
        { label: 'Ordinary Days', value: 'ordinary-days' },
        { label: 'Other', value: 'other' },
      ],
      admin: {
        description: 'Choose the theme that best fits this image.',
      },
    },
    {
      name: 'relatedJourneyEntry',
      type: 'relationship',
      relationTo: 'journey-entries',
      required: false,
      label: 'Related Journey Entry',
      admin: {
        description: 'Connect this image to a chapter in the Journey section.',
      },
    },
    {
      name: 'relatedPoem',
      type: 'relationship',
      relationTo: 'poems',
      required: false,
      label: 'Related Poem',
      admin: {
        description: 'Optional poem associated with this image.',
      },
    },
    {
      name: 'quoteOrThought',
      type: 'textarea',
      required: false,
      label: 'Quote or Thought',
      admin: {
        description: 'A small independent memory or thought attached to the image.',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      required: true,
      defaultValue: false,
      label: 'Featured',
      admin: {
        description: 'Allow this item to appear on the homepage or featured sections.',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      required: true,
      defaultValue: 100,
      label: 'Display Order',
      admin: {
        description: 'Manual ordering within this category. Lower numbers appear first.',
      },
    },
    ...seoFields,
  ],
  versions: {
    drafts: true,
    maxPerDoc: 20,
  },
} as const

export const NotebookEntries = {
  slug: 'notebook-entries',
  admin: {
    group: 'Writing',
    defaultColumns: ['title', 'language', 'entryDate', 'featured', 'updatedAt'],
    defaultSort: '-updatedAt',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: false,
      label: 'Title',
      admin: {
        description: 'Optional. Notebook entries may have no title.',
      },
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'Slug',
      admin: {
        description: 'URL-friendly identifier. Derived from title when possible, otherwise enter manually.',
      },
    },
    {
      name: 'content',
      type: 'textarea',
      required: true,
      label: 'Content',
      admin: {
        description: 'Short observation, thought, or mini journal entry. Keep it lightweight.',
      },
    },
    {
      name: 'language',
      type: 'select',
      required: true,
      defaultValue: 'en',
      label: 'Language',
      options: [
        { label: 'Nepali', value: 'ne' },
        { label: 'English', value: 'en' },
        { label: 'Mixed', value: 'mixed' },
      ],
      admin: {
        description: 'Primary language for this notebook entry.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Image',
      admin: {
        description: 'Optional image associated with this notebook entry.',
      },
    },
    {
      name: 'location',
      type: 'text',
      required: false,
      label: 'Location',
      admin: {
        description: 'Where this thought or observation occurred.',
      },
    },
    {
      name: 'entryDate',
      type: 'date',
      required: false,
      label: 'Entry Date',
      admin: {
        description: 'Approximate date of this notebook entry.',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      required: true,
      defaultValue: false,
      label: 'Featured',
      admin: {
        description: 'Allow this entry to appear on the homepage or featured sections.',
      },
    },
  ],
  versions: {
    drafts: true,
    maxPerDoc: 20,
  },
} as const

export const collections = [
  Users,
  Media,
  Poems,
  JourneyEntries,
  GalleryItems,
  NotebookEntries,
]
