import type { CollectionConfig } from 'payload'

export const Stores: CollectionConfig = {
  slug: 'stores',
  admin: { useAsTitle: 'name' },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'category', type: 'relationship', relationTo: 'categories' },
    // Location comes only through the unit (no duplicated floor field).
    { name: 'unit', type: 'relationship', relationTo: 'units' },
    { name: 'description', type: 'textarea', localized: true },
  ],
}
