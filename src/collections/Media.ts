import { resolve } from 'node:path'
import type { CollectionConfig } from 'payload'

export const Media = {
  slug: 'media',
  access: { read: () => true },
  upload: {
    staticDir: resolve('media'),
    mimeTypes: ['image/*'],
  },
  fields: [{ name: 'alt', type: 'text', required: true }],
} satisfies CollectionConfig
