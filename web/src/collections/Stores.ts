import type { CollectionConfig } from 'payload'
import { buildSearchText } from '../lib/search'

export const Stores: CollectionConfig = {
  slug: 'stores',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'category', 'unit'] },
  access: { read: () => true },
  hooks: {
    beforeChange: [
      // search_text = name + category (uz+ru names, keywords) + description, normalised to plain Latin.
      async ({ data, req }) => {
        let categoryParts: string[] = []
        if (data.category) {
          const id = typeof data.category === 'object' ? data.category.id : data.category
          const cat = await req.payload.findByID({ collection: 'categories', id, locale: 'all', depth: 0 })
          for (const field of ['name', 'keywords'] as const) {
            const v = cat[field] as unknown
            if (v && typeof v === 'object') categoryParts.push(...Object.values(v as Record<string, string>))
          }
        }
        const description = data.description
        const descParts = description && typeof description === 'object' ? Object.values(description) : [description]
        data.searchText = buildSearchText([data.name, ...categoryParts, ...(descParts as string[])])
        return data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    { name: 'category', type: 'relationship', relationTo: 'categories' },
    // Location comes only through the unit (no duplicated floor field).
    { name: 'unit', type: 'relationship', relationTo: 'units' },
    { name: 'description', type: 'textarea', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'hours', type: 'text', admin: { description: 'e.g. 10:00–21:00' } },
    { name: 'phone', type: 'text', admin: { description: 'e.g. +998 90 123 45 67' } },
    { name: 'telegram', type: 'text', admin: { description: 'Username without @' } },
    {
      name: 'searchText',
      type: 'text',
      index: true,
      admin: { readOnly: true, position: 'sidebar', description: 'Filled automatically on save' },
    },
  ],
}
