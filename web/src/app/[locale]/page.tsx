import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { use } from 'react'
import { routing } from '@/i18n/routing'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params)
  setRequestLocale(locale)
  const t = useTranslations('Home')
  const l = useTranslations('Lang')
  return (
    <main style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h1>{t('title')}</h1>
      <p>{t('subtitle')}</p>
      <nav>
        <a href="/uz">{l('uz')}</a> · <a href="/ru">{l('ru')}</a>
      </nav>
    </main>
  )
}
