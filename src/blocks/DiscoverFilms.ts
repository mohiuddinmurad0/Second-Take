import type { Block } from 'payload'

export const DiscoverFilms = {
  slug: 'discoverFilms',
  fields: [
    { name: 'heading', type: 'text', required: true, defaultValue: 'Discover films' },
    {
      name: 'layout',
      type: 'select',
      required: true,
      defaultValue: 'list',
      options: [
        { label: 'List', value: 'list' },
        { label: 'Grid', value: 'grid' },
        { label: 'Slider', value: 'slider' },
      ],
    },
  ],
} satisfies Block
