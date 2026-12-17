import type { CollectionConfig } from 'payload'

// Files: local disk in dev; Vercel Blob in production (plugin in payload.config.ts, see docs/decisions.md).
export const Media: CollectionConfig = {
  slug: 'media',
  access: { read: () => true },
  upload: { mimeTypes: ['image/*'], imageSizes: [{ name: 'card', width: 640 }] },
  fields: [{ name: 'alt', type: 'text', localized: true }],
}
