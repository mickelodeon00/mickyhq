import type { CollectionConfig } from 'payload'

const formatSlug = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const Posts: CollectionConfig = {
  slug: 'posts',
  orderable: true,
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'categories', 'publishedAt'],
    description: 'Blog posts and articles',
  },
  access: {
    read: () => true,
  },
  fields: [
    // Main content — left side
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
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from title. URL-friendly.',
      },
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
      name: 'excerpt',
      type: 'textarea',
      admin: {
        description: 'Short summary shown in post listings.',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
    },

    // Sidebar — right side
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
        { label: 'Pending', value: 'pending' },
      ],
      defaultValue: 'draft',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Pin to homepage.',
      },
    },
    {
      name: 'categories',
      type: 'array',
      admin: {
        position: 'sidebar',
      },
      fields: [
        {
          name: 'category',
          type: 'text',
        },
      ],
    },
    {
      name: 'tags',
      type: 'array',
      admin: {
        position: 'sidebar',
      },
      fields: [
        {
          name: 'tag',
          type: 'text',
        },
      ],
    },
    {
      name: 'views',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },

    // SEO — grouped tab
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        {
          name: 'seoTitle',
          type: 'text',
          admin: {
            description: 'Overrides title in search results. Max 60 chars.',
          },
        },
        {
          name: 'seoDescription',
          type: 'textarea',
          admin: {
            description: 'Shows under your link in Google. Max 160 chars.',
          },
        },
        {
          name: 'ogImage',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Image shown when shared on social media.',
          },
        },
      ],
    },
  ],
  timestamps: true,
}