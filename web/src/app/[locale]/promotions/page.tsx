import { getTranslations, setRequestLocale } from 'next-intl/server'
import { getActivePromotions } from '@/lib/data'
import { PromoCard } from '@/components/PromoCard'

export const dynamic = 'force-dynamic' // expiry is decided per request

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Promo' })
  return { title: `${t('title')} — Baraka` }
}

export default async function PromotionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('Promo')
  const promos = await getActivePromotions(locale)
  return (
    <main>
      <h1>{t('title')}</h1>
      {promos.length === 0 ? (
        <p>{t('empty')}</p>
      ) : (
        <ul className="grid">
          {promos.map((p) => <PromoCard key={p.id} promo={p} locale={locale} />)}
        </ul>
      )}
    </main>
  )
}
