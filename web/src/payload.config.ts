import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'

import { Users } from './collections/Users'
import { Floors } from './collections/Floors'
import { Units } from './collections/Units'
import { Categories } from './collections/Categories'
import { Stores } from './collections/Stores'
import { Media } from './collections/Media'
import { Promotions } from './collections/Promotions'
import { SiteSettings } from './globals/SiteSettings'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: { user: Users.slug, importMap: { baseDir: path.resolve(dirname) } },
  collections: [Users, Floors, Units, Categories, Stores, Media, Promotions],
  globals: [SiteSettings],
  localization: { locales: ['uz', 'ru'], defaultLocale: 'uz', fallback: true },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URL || '' }, push: false, migrationDir: path.resolve(dirname, 'migrations') }),
  sharp,
  // Uploaded media go to Vercel Blob when BLOB_READ_WRITE_TOKEN is set (Vercel); otherwise local disk (dev).
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
})
