import type { CollectionConfig } from 'payload'

export const Users = {
  slug: 'users',
  auth: true,
  admin: { useAsTitle: 'email' },
  fields: [],
} satisfies CollectionConfig
