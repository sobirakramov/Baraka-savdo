import type { CollectionConfig } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  admin: { useAsTitle: 'name' },
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    { name: 'slug', type: 'text', required: true, unique: true },
    {
      name: 'keywords',
      type: 'text',
      localized: true,
      admin: { description: 'Extra words people may type (synonyms), e.g. "poyabzal tufli krossovka"' },
    },
  ],
}
