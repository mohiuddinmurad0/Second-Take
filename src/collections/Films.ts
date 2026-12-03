import { slugField, type CollectionConfig } from 'payload'

export const Films = {
  slug: 'films',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'releaseYear', 'genre'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField(),
    { name: 'releaseYear', type: 'number', required: true, min: 1888 },
    { name: 'genre', type: 'text', required: true },
    { name: 'runtimeMinutes', type: 'number', required: true, min: 1 },
    { name: 'synopsis', type: 'textarea', required: true },
    { name: 'still', type: 'upload', relationTo: 'media', required: true },
  ],
} satisfies CollectionConfig
