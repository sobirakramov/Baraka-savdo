// Run: npm run seed   (needs DATABASE_URL). Idempotent and NEVER deletes: it only adds what is missing.
import { getPayload, type Where } from 'payload'
import config from '../payload.config'
import { categories, floors, stores } from './demo-data'

const slugify = (s: string) =>
  s.toLowerCase().replace(/['’ʻ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

async function main() {
  console.log('seed: start', !!process.env.DATABASE_URL)
  const payload = await getPayload({ config })
  console.log('seed: payload ready')
  const find = async (collection: 'floors' | 'categories' | 'units' | 'stores', where: Where) =>
    (await payload.find({ collection, where, limit: 1, depth: 0 })).docs[0]

  const floorIds = new Map<number, number>()
  for (const f of floors) {
    let doc = await find('floors', { level: { equals: f.level } })
    if (!doc) {
      doc = await payload.create({ collection: 'floors', locale: 'uz', data: { level: f.level, name: f.name.uz } })
      await payload.update({ collection: 'floors', id: doc.id, locale: 'ru', data: { name: f.name.ru } })
    }
    floorIds.set(f.level, doc.id as number)
  }

  const catIds = new Map<string, number>()
  for (const c of categories) {
    let doc = await find('categories', { slug: { equals: c.slug } })
    if (!doc) {
      doc = await payload.create({ collection: 'categories', locale: 'uz', data: { slug: c.slug, name: c.name.uz, keywords: c.keywords.uz } })
      await payload.update({ collection: 'categories', id: doc.id, locale: 'ru', data: { name: c.name.ru, keywords: c.keywords.ru } })
    }
    catIds.set(c.slug, doc.id as number)
  }

  const perFloor = new Map<number, number>()
  let created = 0
  for (const s of stores) {
    const slug = slugify(s.name)
    if (await find('stores', { slug: { equals: slug } })) continue
    const n = (perFloor.get(s.floor) ?? 0) + 1
    perFloor.set(s.floor, n)
    const code = `F${s.floor}-${String(n).padStart(2, '0')}`
    const unit =
      (await find('units', { code: { equals: code } })) ??
      (await payload.create({ collection: 'units', data: { code, floor: floorIds.get(s.floor)! } }))
    const phoneTail = String(1000 + created * 37).slice(-4)
    const store = await payload.create({
      collection: 'stores',
      locale: 'uz',
      data: {
        name: s.name,
        slug,
        category: catIds.get(s.category)!,
        unit: unit.id,
        description: s.desc.uz,
        hours: '10:00–21:00',
        phone: `+998 90 000 ${phoneTail.slice(0, 2)} ${phoneTail.slice(2)}`,
        telegram: slug.replace(/-/g, '_'),
      },
    })
    await payload.update({ collection: 'stores', id: store.id, locale: 'ru', data: { description: s.desc.ru } })
    created++
  }
  console.log(`Seed done: ${created} new stores (${stores.length} in demo data).`)
  process.exit(0)
}
await main().catch((e) => { console.error("SEED FAILED", e); process.exit(1) })
