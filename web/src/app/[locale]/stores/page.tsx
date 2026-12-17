import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { findStores, getCategories, getFloors } from '@/lib/data'

export const dynamic = 'force-dynamic'

type SP = { q?: string; category?: string; floor?: string }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Catalog' })
  return { title: `${t('title')} — Baraka` }
}

export default async function CatalogPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<SP>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const sp = await searchParams
  const t = await getTranslations('Catalog')
  const [stores, categories, floors] = await Promise.all([
    findStores(locale, sp),
    getCategories(locale),
    getFloors(locale),
  ])
  const hasFilters = Boolean(sp.q || sp.category || sp.floor)
  return (
    <main>
      <h1>{t('title')}</h1>
      {/* A plain GET form: the filters live in the URL, so a result can be shared. */}
      <form className="filters" method="get" action={`/${locale}/stores`}>
        <input type="search" name="q" defaultValue={sp.q ?? ''} placeholder={t('searchPlaceholder')} aria-label={t('search')} />
        <select name="category" defaultValue={sp.category ?? ''} aria-label={t('allCategories')}>
          <option value="">{t('allCategories')}</option>
          {categories.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
        </select>
        <select name="floor" defaultValue={sp.floor ?? ''} aria-label={t('allFloors')}>
          <option value="">{t('allFloors')}</option>
          {floors.map((f) => <option key={f.id} value={f.level}>{f.name}</option>)}
        </select>
        <button className="btn" type="submit">{t('search')}</button>
      </form>
      <p className="meta">
        {t('found', { count: stores.length })}{' '}
        {hasFilters && <Link href="/stores">{t('reset')}</Link>}
      </p>
      {stores.length === 0 ? (
        <p>{t('empty')}</p>
      ) : (
        <ul className="grid">
          {stores.map((s) => {
            const cat = typeof s.category === 'object' ? s.category : null
            const unit = typeof s.unit === 'object' ? s.unit : null
            const floor = unit && typeof unit.floor === 'object' ? unit.floor : null
            return (
              <li key={s.id} className="card">
                <Link href={`/stores/${s.slug}`}>
                  <h2>{s.name}</h2>
                  <p className="meta">{[cat?.name, floor?.name, unit?.code].filter(Boolean).join(' · ')}</p>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </main>
  )
}
