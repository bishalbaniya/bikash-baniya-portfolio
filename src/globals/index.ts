import { seoFields } from '../fields/seoFields'

export const Profile = {
  slug: 'profile',
  admin: {
    group: 'Profile / Settings',
    description: 'Primary identity content used across the site.',
  },
  fields: [
    {
      name: 'fullName',
      type: 'text',
      required: true,
      label: 'Full Name',
      defaultValue: 'Bikash Baniya',
      admin: {
        description: 'Public display name. Keep it consistent with branding.',
      },
    },
    {
      name: 'shortName',
      type: 'text',
      required: false,
      label: 'Short Name',
      admin: {
        description: 'Optional shorter form for tight layouts.',
      },
    },
    {
      name: 'heroPortrait',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Hero Portrait',
      admin: {
        description: 'Primary portrait used on the homepage hero.',
      },
    },
    {
      name: 'secondaryPortrait',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Secondary Portrait',
      admin: {
        description: 'Secondary portrait for About or other sections.',
      },
    },
    {
      type: 'group',
      name: 'origin',
      label: 'Origin',
      admin: {
        description: 'Stable biographical roots. Update only when permanent background changes.',
      },
      fields: [
        {
          name: 'place',
          type: 'text',
          required: true,
          defaultValue: 'Manahari, Makawanpur, Nepal',
          label: 'Place',
          admin: {
            description: 'Hometown and country.',
          },
        },
        {
          name: 'school',
          type: 'text',
          required: true,
          defaultValue: 'Rastriya Rotary School',
          label: 'School',
          admin: {
            description: 'Foundational school name.',
          },
        },
        {
          name: 'schoolLocation',
          type: 'text',
          required: true,
          defaultValue: 'Manahari-7, Makawanpur',
          label: 'School Location',
          admin: {
            description: 'Full address or area of the school.',
          },
        },
      ],
    },
    {
      type: 'group',
      name: 'currentChapter',
      label: 'Current Chapter',
      admin: {
        description: 'Current life chapter. Do not frame South Korea as the final achievement or destination.',
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          defaultValue: 'South Korea',
          label: 'Label',
          admin: {
            description: 'Short chapter name, e.g. "South Korea".',
          },
        },
        {
          name: 'description',
          type: 'textarea',
          required: false,
          label: 'Description',
          admin: {
            description: 'Describe the current chapter. Do not frame South Korea as the final achievement or destination.',
          },
        },
      ],
    },
    {
      name: 'biography',
      type: 'richText',
      required: false,
      label: 'Biography',
      admin: {
        description: 'Longer personal introduction for the About page.',
      },
    },
    {
      name: 'shortIntroduction',
      type: 'textarea',
      required: false,
      label: 'Short Introduction',
      admin: {
        description: 'Brief profile introduction for selected sections.',
      },
    },
    {
      name: 'socialLinks',
      type: 'array',
      required: false,
      label: 'Social Links',
      admin: {
        description: 'Public social profiles and contact links.',
      },
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          label: 'Platform',
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'Email', value: 'email' },
            { label: 'Other', value: 'other' },
          ],
          admin: {
            description: 'Choose the platform this link belongs to.',
          },
        },
        {
          name: 'label',
          type: 'text',
          required: false,
          label: 'Label',
          admin: {
            description: 'Optional display label for this link.',
          },
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          label: 'URL',
          admin: {
            description: 'Full URL including protocol, e.g. https://...',
          },
        },
      ],
    },
    {
      name: 'contactEmail',
      type: 'email',
      required: false,
      label: 'Contact Email',
      admin: {
        description: 'Optional public contact email.',
      },
    },
    ...seoFields,
  ],


} as const

export const SiteSettings = {
  slug: 'site-settings',
  admin: {
    group: 'Profile / Settings',
    description: 'Global site-wide settings and feature toggles.',
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      label: 'Site Name',
      defaultValue: 'Bikash Baniya',
      admin: {
        description: 'Public site name used in titles and branding.',
      },
    },
    {
      name: 'siteDescription',
      type: 'textarea',
      required: false,
      label: 'Site Description',
      admin: {
        description: 'Optional short description of the site.',
      },
    },
    {
      name: 'defaultSocialImage',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Default Social Image',
      admin: {
        description: 'Fallback image used when sharing pages that do not define their own social image.',
      },
    },
    {
      type: 'group',
      name: 'featureFlags',
      label: 'Feature Flags',
      admin: {
        description: 'Toggle optional behaviors across the site.',
      },
      fields: [
        {
          name: 'customCursor',
          type: 'checkbox',
          required: true,
          defaultValue: true,
          label: 'Enable Desktop Cursor Effect',
          admin: {
            description: 'Controls the optional desktop cursor-following effect. Mobile/touch devices will never use this effect.',
          },
        },
      ],
    },
    {
      type: 'group',
      name: 'seoDefaults',
      label: 'SEO Defaults',
      admin: {
        description: 'Global SEO fallbacks used when individual documents do not override them.',
      },
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          required: false,
          label: 'Default Meta Title',
          defaultValue: 'Bikash Baniya',
          admin: {
            description: 'Fallback title tag value.',
          },
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          required: false,
          label: 'Default Meta Description',
          admin: {
            description: 'Fallback meta description for pages without custom SEO fields.',
          },
        },
        {
          name: 'socialImage',
          type: 'upload',
          relationTo: 'media',
          required: false,
          label: 'Default Social Image',
          admin: {
            description: 'Fallback social sharing image.',
          },
        },
      ],
    },
  ],
} as const

export const globals = [Profile, SiteSettings]
