import { redirect } from '@/i18n/navigation'
import { setRequestLocale } from 'next-intl/server'

// Old placeholder URL (Stage 2): the floor now lives on the interactive map.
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
  const q = store ? `store=${encodeURIComponent(store)}` : `floor=${encodeURIComponent(level)}`
  redirect({ href: `/map?${q}`, locale })
}
