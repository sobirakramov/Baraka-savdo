import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { LangSwitch } from '@/components/LangSwitch'
import '../globals.css'

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations({ locale, namespace: 'Nav' })
  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>
          <header className="site">
            <div className="wrap">
              <Link href="/" className="logo">Baraka</Link>
              <nav>
                <Link href="/stores">{t('stores')}</Link>
                <Link href="/map">{t('map')}</Link>
                <Link href="/promotions">{t('promotions')}</Link>
                <LangSwitch />
              </nav>
            </div>
          </header>
          <div className="wrap">{children}</div>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
