import type { CollectionConfig } from 'payload'

const formatSlug = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const Projects: CollectionConfig = {
  slug: 'projects',
  orderable: true,
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'featured', 'status', 'built_at'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: { position: 'sidebar' },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (typeof value === 'string' && value.trim().length > 0) {
              return formatSlug(value)
            }
            const title = data?.title
            if (typeof title === 'string' && title.trim().length > 0) {
              return formatSlug(title)
            }
            return value
          },
        ],
      },
    },
    {
      name: 'tagline',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
    },
    {
      name: 'status',
      type: 'select',
      options: ['draft', 'published', 'archived'],
      defaultValue: 'draft',
      admin: { position: 'sidebar' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'images',
      type: 'array',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'stack',
      type: 'array',
      fields: [
        { name: 'tech', type: 'text' },
      ],
    },
    {
      name: 'highlights',
      type: 'array',
      fields: [
        { name: 'point', type: 'text' },
      ],
    },
    {
      name: 'github_url',
      type: 'text',
    },
    {
      name: 'live_url',
      type: 'text',
    },
    {
      name: 'built_at',
      type: 'date',
      admin: { position: 'sidebar' },
    },
  ],
}