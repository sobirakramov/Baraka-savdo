import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import { normalizeSearch } from './search'

export async function getCategories(locale: string) {
  const payload = await getPayload({ config })
  return (await payload.find({ collection: 'categories', locale: locale as 'uz' | 'ru', limit: 100, sort: 'name', pagination: false })).docs
}

export async function getFloors(locale: string) {
  const payload = await getPayload({ config })
  return (await payload.find({ collection: 'floors', locale: locale as 'uz' | 'ru', limit: 20, sort: 'level', pagination: false })).docs
}

export type CatalogFilters = { q?: string; category?: string; floor?: string }

export async function findStores(locale: string, f: CatalogFilters) {
  const payload = await getPayload({ config })
  const and: Where[] = []
  // every word must be inside search_text (same normalisation as when saving)
  for (const token of normalizeSearch(f.q ?? '').split(' ').filter(Boolean)) {
    and.push({ searchText: { contains: token } })
  }
  if (f.category) and.push({ 'category.slug': { equals: f.category } })
  if (f.floor && /^\d+$/.test(f.floor)) and.push({ 'unit.floor.level': { equals: Number(f.floor) } })
  return (
    await payload.find({
      collection: 'stores',
      locale: locale as 'uz' | 'ru',
      where: { and },
      depth: 2,
      sort: 'name',
      limit: 200,
      pagination: false,
    })
  ).docs
}

export async function getStore(locale: string, slug: string) {
  const payload = await getPayload({ config })
  const res = await payload.find({
    collection: 'stores',
    locale: locale as 'uz' | 'ru',
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
  })
  return res.docs[0] ?? null
}
