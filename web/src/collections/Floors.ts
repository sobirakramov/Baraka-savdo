import type { CollectionConfig } from 'payload'

export const Floors: CollectionConfig = {
  slug: 'floors',
  admin: { useAsTitle: 'name' },
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    { name: 'level', type: 'number', required: true, unique: true },
    { name: 'svgPath', type: 'text', admin: { description: 'Path to the floor plan SVG (Stage 3)' } },
  ],
}
