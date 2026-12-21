import type { CollectionConfig } from 'payload'

// Public reads only ever go through lib/data.ts, which adds the date filter (startsAt <= now < endsAt).
export const Promotions: CollectionConfig = {
  slug: 'promotions',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'store', 'startsAt', 'endsAt'] },
  access: { read: () => true },
  fields: [
    { name: 'store', type: 'relationship', relationTo: 'stores', required: true },
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'terms', type: 'textarea', localized: true, admin: { description: 'Conditions, e.g. "-20% on all sneakers"' } },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'startsAt', type: 'date', required: true, index: true, admin: { date: { pickerAppearance: 'dayAndTime' } } },
    {
      name: 'endsAt',
      type: 'date',
      required: true,
      index: true,
      admin: { description: 'After this moment the promotion disappears from the site by itself', date: { pickerAppearance: 'dayAndTime' } },
      validate: (value: unknown, { siblingData }: { siblingData: { startsAt?: string } }) => {
        if (!value) return 'Required'
        if (siblingData?.startsAt && new Date(value as string) <= new Date(siblingData.startsAt)) return 'End must be after start'
        return true
      },
    },
    { name: 'promoCode', type: 'text', admin: { description: 'Optional' } },
  ],
}
