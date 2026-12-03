import { resolve } from 'node:path'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { Films } from './collections/Films'
import { Media } from './collections/Media'
import { Reviews } from './collections/Reviews'
import { Users } from './collections/Users'
import { Home } from './globals/Home'

const secret = process.env.PAYLOAD_SECRET
const databaseURL = process.env.DATABASE_URL

if (!secret || !databaseURL) {
  throw new Error('Set PAYLOAD_SECRET and DATABASE_URL in your .env file.')
}

export default buildConfig({
  secret,
  admin: {
    user: Users.slug,
    importMap: { baseDir: resolve('src') },
    meta: { titleSuffix: ' | Second Take' },
  },
  collections: [Films, Reviews, Media, Users],
  globals: [Home],
  db: sqliteAdapter({
    client: { url: databaseURL },
    migrationDir: resolve('src/migrations'),
    push: false,
  }),
  editor: lexicalEditor(),
  sharp,
  typescript: {
    outputFile: resolve('src/payload-types.ts'),
  },
})
