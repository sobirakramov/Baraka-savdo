'use client'
import { useLocale } from 'next-intl'
import { usePathname } from '@/i18n/navigation'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { Link } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

function Inner() {
  const locale = useLocale()
  const pathname = usePathname()
  const qs = useSearchParams().toString()
  const href = qs ? `${pathname}?${qs}` : pathname
  return (
    <span>
      {routing.locales.map((l, i) => (
        <span key={l}>
          {i > 0 && ' · '}
          {l === locale ? <strong>{l.toUpperCase()}</strong> : <Link href={href} locale={l}>{l.toUpperCase()}</Link>}
        </span>
      ))}
    </span>
  )
}
export function LangSwitch() {
  return <Suspense fallback={null}><Inner /></Suspense>
}
