export const seoFields = [
  {
    type: 'text',
    name: 'metaTitle',
    label: 'Meta Title',
    required: false,
    admin: {
      description: 'Optional SEO title. Falls back to the document title if empty.',
    },
  },
  {
    type: 'textarea',
    name: 'metaDescription',
    label: 'Meta Description',
    required: false,
    admin: {
      description: 'Optional SEO description.',
    },
  },
  {
    type: 'upload',
    name: 'socialImage',
    label: 'Social Image',
    relationTo: 'media',
    required: false,
    admin: {
      description: 'Optional image used when sharing on social media.',
    },
  },
]
