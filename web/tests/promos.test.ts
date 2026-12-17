import { describe, expect, it } from 'vitest'
import { activePromoWhere, isPromoActive, safeUrl } from '@/lib/promos'
import { promos } from '@/seed/demo-data'

const now = new Date('2026-12-17T12:00:00Z')
const at = (offsetHours: number) => new Date(now.getTime() + offsetHours * 3600_000).toISOString()

describe('isPromoActive (expired / not-started promotions are hidden)', () => {
  it('shows a running promotion', () => {
    expect(isPromoActive({ startsAt: at(-1), endsAt: at(1) }, now)).toBe(true)
  })
  it('hides an expired promotion', () => {
    expect(isPromoActive({ startsAt: at(-48), endsAt: at(-1) }, now)).toBe(false)
  })
  it('hides a promotion that has not started yet', () => {
    expect(isPromoActive({ startsAt: at(1), endsAt: at(48) }, now)).toBe(false)
  })
  it('boundaries: live exactly at startsAt, over exactly at endsAt', () => {
    expect(isPromoActive({ startsAt: at(0), endsAt: at(5) }, now)).toBe(true)
    expect(isPromoActive({ startsAt: at(-5), endsAt: at(0) }, now)).toBe(false)
  })
  it('broken dates never show a promotion', () => {
    expect(isPromoActive({ startsAt: 'oops', endsAt: at(5) }, now)).toBe(false)
  })
})

describe('activePromoWhere (the same rule, done in the database query)', () => {
  it('asks for startsAt <= now and endsAt > now', () => {
    expect(activePromoWhere(now).and).toEqual([
      { startsAt: { less_than_equal: now.toISOString() } },
      { endsAt: { greater_than: now.toISOString() } },
    ])
  })
})

describe('demo promotions', () => {
  it('contain running ones and also one expired and one future one for the check', () => {
    const day = 24 * 3600_000
    const run = (p: (typeof promos)[number]) =>
      isPromoActive({ startsAt: new Date(now.getTime() + p.startDays * day), endsAt: new Date(now.getTime() + p.endDays * day) }, now)
    expect(promos.filter(run).length).toBeGreaterThanOrEqual(3)
    expect(promos.filter((p) => !run(p)).length).toBe(2)
  })
})

describe('safeUrl', () => {
  it('allows https and http, blocks javascript: and garbage', () => {
    expect(safeUrl('https://maps.google.com/?q=x')).toContain('https://maps.google.com')
    expect(safeUrl('javascript:alert(1)')).toBeNull()
    expect(safeUrl('not a url')).toBeNull()
    expect(safeUrl(null)).toBeNull()
  })
})
