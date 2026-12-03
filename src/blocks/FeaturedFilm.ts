import type { Block } from 'payload'

export const FeaturedFilm = {
  slug: 'featuredFilm',
  fields: [
    { name: 'label', type: 'text', required: true, defaultValue: 'Editor’s Pick' },
    { name: 'film', type: 'relationship', relationTo: 'films', required: true },
  ],
} satisfies Block
