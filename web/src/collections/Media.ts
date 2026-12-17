import type { CollectionConfig } from 'payload'

// Local disk for now; Stage 1 plan says Cloudflare R2 (set up with the deploy, see docs/handoff/stage-2.md).
export const Media: CollectionConfig = {
  slug: 'media',
  access: { read: () => true },
  upload: { mimeTypes: ['image/*'], imageSizes: [{ name: 'card', width: 640 }] },
  fields: [{ name: 'alt', type: 'text', localized: true }],
}
