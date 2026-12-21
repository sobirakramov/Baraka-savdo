import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { getActivePromotions, getStore } from '@/lib/data'
import { PromoCard } from '@/components/PromoCard'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  const s = await getStore(locale, slug)
  if (!s) return {}
  const cat = typeof s.category === 'object' ? s.category?.name : ''
  return {
    title: `${s.name} — Baraka`,
    description: [cat, s.description].filter(Boolean).join('. ').slice(0, 160),
  }
}

export default async function StorePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Store')
  const tp = await getTranslations('Promo')
  const s = await getStore(locale, slug)
  if (!s) notFound()
  const promos = await getActivePromotions(locale, { storeId: s.id })
  const cat = typeof s.category === 'object' ? s.category : null
  const unit = typeof s.unit === 'object' ? s.unit : null
  const floor = unit && typeof unit.floor === 'object' ? unit.floor : null
  const img = typeof s.image === 'object' && s.image ? s.image : null
  return (
    <main>
      <p><Link href="/stores">{t('back')}</Link></p>
      <h1>{s.name}</h1>
      {cat && <p className="meta">{cat.name}</p>}
      {img?.url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="hero" src={img.sizes?.card?.url ?? img.url} alt={img.alt ?? s.name} loading="lazy" />
      )}
      {s.description && <p>{s.description}</p>}
      <dl className="facts">
        {floor && (<><dt>{t('floor')}</dt><dd>{floor.name}</dd></>)}
        {unit && (<><dt>{t('unit')}</dt><dd>{unit.code}</dd></>)}
        {s.hours && (<><dt>{t('hours')}</dt><dd>{s.hours}</dd></>)}
        {s.phone && (<><dt>{t('phone')}</dt><dd><a href={`tel:${s.phone.replace(/[^+\d]/g, '')}`}>{s.phone}</a></dd></>)}
        {s.telegram && (<><dt>{t('telegram')}</dt><dd><a href={`https://t.me/${s.telegram}`} rel="noopener noreferrer">@{s.telegram}</a></dd></>)}
      </dl>
      {floor && <Link className="btn" href={`/map?store=${s.slug}`}>{t('showOnMap')}</Link>}
      {promos.length > 0 && (
        <section>
          <h2>{tp('storePromos')}</h2>
          <ul className="grid">
            {promos.map((p) => <PromoCard key={p.id} promo={p} locale={locale} showStore={false} />)}
          </ul>
        </section>
      )}
    </main>
  )
}
