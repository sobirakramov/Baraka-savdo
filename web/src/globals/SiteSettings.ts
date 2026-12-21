import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: { read: () => true },
  fields: [
    { name: 'hours', type: 'text', localized: true, admin: { description: 'e.g. Every day 10:00–22:00' } },
    { name: 'address', type: 'textarea', localized: true },
    { name: 'phone', type: 'text' },
    { name: 'instagram', type: 'text', admin: { description: 'Full https link' } },
    { name: 'telegram', type: 'text', admin: { description: 'Username without @' } },
    { name: 'facebook', type: 'text', admin: { description: 'Full https link' } },
    { name: 'mapUrl', type: 'text', admin: { description: 'Google or Yandex Maps link to the mall (https)' } },
    { name: 'bannerVideoUrl', type: 'text', admin: { description: 'Optional: direct https link to an .mp4 (used only if there are no banner images)' } },
    {
      name: 'banners',
      type: 'array',
      labels: { singular: 'Banner', plural: 'Banners' },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', type: 'text', localized: true },
        { name: 'link', type: 'text', admin: { description: 'Optional: path like /promotions' } },
      ],
    },
  ],
}
