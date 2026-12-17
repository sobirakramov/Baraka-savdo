import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { findStores, getFloors } from '@/lib/data'

export const dynamic = 'force-dynamic'

// Placeholder until Stage 3 (interactive SVG map): lists the floor's stores.
export default async function FloorPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; level: string }>
  searchParams: Promise<{ store?: string }>
}) {
  const { locale, level } = await params
  setRequestLocale(locale)
  const { store } = await searchParams
  const t = await getTranslations('Floor')
  const floor = (await getFloors(locale)).find((f) => String(f.level) === level)
  if (!floor) notFound()
  const stores = await findStores(locale, { floor: level })
  return (
    <main>
      <h1>{floor.name}</h1>
      <p className="meta">{t('mapSoon')}</p>
      <h2>{t('stores')}</h2>
      <ul className="grid">
        {stores.map((s) => {
          const unit = typeof s.unit === 'object' ? s.unit : null
          return (
            <li key={s.id} className="card" style={s.slug === store ? { outline: '3px solid var(--brand)' } : undefined}>
              <Link href={`/stores/${s.slug}`}>
                <h2>{s.name}</h2>
                <p className="meta">{unit?.code}</p>
              </Link>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
