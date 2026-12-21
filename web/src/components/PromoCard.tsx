import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'

type PromoDoc = {
  id: number | string
  title: string
  terms?: string | null
  promoCode?: string | null
  endsAt: string
  image?: unknown
  store?: unknown
}

// Server component: one promotion card. `showStore` is off on the store page (the store is already known).
export async function PromoCard({ promo, locale, showStore = true }: { promo: PromoDoc; locale: string; showStore?: boolean }) {
  const t = await getTranslations({ locale, namespace: 'Promo' })
  const store = typeof promo.store === 'object' && promo.store ? (promo.store as { name: string; slug: string; unit?: unknown }) : null
  const unit = store && typeof store.unit === 'object' && store.unit ? (store.unit as { code: string; floor?: unknown }) : null
  const floor = unit && typeof unit.floor === 'object' && unit.floor ? (unit.floor as { name: string }) : null
  const img = typeof promo.image === 'object' && promo.image ? (promo.image as { url?: string; alt?: string; sizes?: { card?: { url?: string } } }) : null
  const date = new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'uz-UZ', { day: 'numeric', month: 'long', timeZone: 'Asia/Tashkent' }).format(new Date(promo.endsAt))
  return (
    <li className="card promo">
      {img?.url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="hero" src={img.sizes?.card?.url ?? img.url} alt={img.alt ?? promo.title} loading="lazy" />
      )}
      <div className="body">
        <h2>{promo.title}</h2>
        {promo.terms && <p>{promo.terms}</p>}
        <p className="meta">
          <strong>{t('until', { date })}</strong>
          {promo.promoCode && <> · {t('code')}: <code>{promo.promoCode}</code></>}
        </p>
        {showStore && store && (
          <p className="meta">
            <Link href={`/stores/${store.slug}`}>{store.name}</Link>
            {floor || unit ? ` · ${[floor?.name, unit?.code].filter(Boolean).join(' · ')}` : ''}
          </p>
        )}
      </div>
    </li>
  )
}
