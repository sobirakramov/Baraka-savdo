import type { CollectionConfig } from 'payload'

// A unit = one room on a floor plan. `code` must equal the `id` of the room's shape in the SVG (e.g. F1-07).
export const Units: CollectionConfig = {
  slug: 'units',
  admin: { useAsTitle: 'code' },
  access: { read: () => true },
  fields: [
    { name: 'code', type: 'text', required: true, unique: true },
    { name: 'floor', type: 'relationship', relationTo: 'floors', required: true },
  ],
}
