import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { getActivePromotions, getCategories, getSiteSettings } from '@/lib/data'
import { safeUrl } from '@/lib/promos'
import { PromoCard } from '@/components/PromoCard'

export const dynamic = 'force-dynamic' // active promotions change with time

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // Check the locale before any database query: a bad URL such as /favicon.ico must not reach the DB.
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  const t = await getTranslations('Home')
  const [settings, categories, promos] = await Promise.all([
    getSiteSettings(locale),
    getCategories(locale),
    getActivePromotions(locale, { limit: 6 }),
  ])
  const banner = settings.banners?.[0]
  const bannerImg = banner && typeof banner.image === 'object' && banner.image ? banner.image : null
  const mapUrl = safeUrl(settings.mapUrl)
  const video = bannerImg ? null : safeUrl(settings.bannerVideoUrl)
  const social = [
    safeUrl(settings.instagram) && { label: 'Instagram', href: safeUrl(settings.instagram)! },
    settings.telegram && { label: 'Telegram', href: `https://t.me/${settings.telegram.replace(/[^\w]/g, '')}` },
    safeUrl(settings.facebook) && { label: 'Facebook', href: safeUrl(settings.facebook)! },
  ].filter(Boolean) as { label: string; href: string }[]
  return (
    <main>
      <section className="banner">
        {bannerImg?.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="hero" src={bannerImg.sizes?.card?.url ?? bannerImg.url} alt={bannerImg.alt ?? t('title')} />
        ) : video ? (
          <video className="hero" src={video} autoPlay muted loop playsInline />
        ) : null}
        <h1>{t('title')}</h1>
        <p>{banner?.caption || t('subtitle')}</p>
      </section>

      {/* GET form to the catalog: works without JavaScript, the query lives in the URL */}
      <form className="filters home-search" method="get" action={`/${locale}/stores`}>
        <input type="search" name="q" placeholder={t('searchPlaceholder')} aria-label={t('search')} />
        <button className="btn" type="submit">{t('search')}</button>
      </form>

      <section>
        <h2>{t('categories')}</h2>
        <ul className="chips">
          {categories.map((c) => (
            <li key={c.id}><Link href={`/stores?category=${c.slug}`}>{c.name}</Link></li>
          ))}
        </ul>
      </section>

      <section>
        <h2>{t('promos')}</h2>
        {promos.length === 0 ? (
          <p className="meta">{t('noPromos')}</p>
        ) : (
          <>
            <ul className="grid">
              {promos.map((p) => <PromoCard key={p.id} promo={p} locale={locale} />)}
            </ul>
            <p><Link href="/promotions">{t('allPromos')}</Link></p>
          </>
        )}
      </section>

      <section>
        <h2>{t('visit')}</h2>
        <dl className="facts">
          {settings.address && (<><dt>{t('address')}</dt><dd>{settings.address}</dd></>)}
          {settings.hours && (<><dt>{t('hours')}</dt><dd>{settings.hours}</dd></>)}
          {settings.phone && (<><dt>{t('phone')}</dt><dd><a href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`}>{settings.phone}</a></dd></>)}
          {social.length > 0 && (
            <>
              <dt>{t('social')}</dt>
              <dd>{social.map((s, i) => (<span key={s.label}>{i > 0 && ' · '}<a href={s.href} rel="noopener noreferrer">{s.label}</a></span>))}</dd>
            </>
          )}
        </dl>
        <p className="row">
          {mapUrl && <a className="btn" href={mapUrl} rel="noopener noreferrer" target="_blank">{t('openMap')}</a>}
          <Link className="btn" href="/map">{t('floorMap')}</Link>
          <Link className="btn" href="/stores">{t('cta')}</Link>
        </p>
      </section>
    </main>
  )
}
