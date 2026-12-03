import type { CollectionConfig } from 'payload'

export const Reviews = {
  slug: 'reviews',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'film', 'reviewer', 'rating'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: { position: 'sidebar' },
    },
    { name: 'film', type: 'relationship', relationTo: 'films', required: true, index: true },
    { name: 'reviewer', type: 'text', required: true },
    { name: 'rating', type: 'number', min: 0, max: 5 },
    {
      name: 'scores',
      type: 'group',
      fields: [
        { name: 'story', type: 'number', min: 0, max: 5 },
        { name: 'performances', type: 'number', min: 0, max: 5 },
        { name: 'visuals', type: 'number', min: 0, max: 5 },
      ],
    },
    { name: 'body', type: 'textarea', required: true },
    { name: 'spoilers', type: 'textarea' },
  ],
} satisfies CollectionConfig
