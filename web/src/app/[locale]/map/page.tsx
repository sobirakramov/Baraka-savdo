import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { FloorMap } from '@/components/FloorMap'
import { findStores, getCategories, getFloors } from '@/lib/data'
import type { MapStore } from '@/lib/map'

export const dynamic = 'force-dynamic'

export default async function MapPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ store?: string; floor?: string; category?: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const sp = await searchParams
  const t = await getTranslations('Map')
  const [floorDocs, categories, storeDocs] = await Promise.all([getFloors(locale), getCategories(locale), findStores(locale, {})])

  // Floor SVGs live in public/floors/floor-<level>.svg
  const floors = await Promise.all(
    floorDocs.map(async (f) => ({
      level: f.level,
      name: f.name,
      svg: await readFile(path.join(process.cwd(), 'public', 'floors', `floor-${f.level}.svg`), 'utf8').catch(() => ''),
    })),
  )

  const stores: MapStore[] = storeDocs.flatMap((s) => {
    const unit = typeof s.unit === 'object' ? s.unit : null
    const floor = unit && typeof unit.floor === 'object' ? unit.floor : null
    if (!unit || !floor) return []
    const cat = typeof s.category === 'object' ? s.category : null
    return [{ slug: s.slug, name: s.name, categorySlug: cat?.slug ?? null, categoryName: cat?.name ?? null, unitCode: unit.code, level: floor.level }]
  })

  const fromStore = stores.find((s) => s.slug === sp.store)
  const initialLevel = fromStore?.level ?? (floors.find((f) => String(f.level) === sp.floor)?.level ?? floors[0]?.level ?? 1)

  return (
    <main>
      <h1>{t('title')}</h1>
      <FloorMap
        floors={floors}
        stores={stores}
        categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
        initialLevel={initialLevel}
        initialStore={fromStore?.slug}
        initialCategory={categories.some((c) => c.slug === sp.category) ? sp.category : undefined}
      />
    </main>
  )
}
