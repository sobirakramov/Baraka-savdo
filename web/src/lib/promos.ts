// Pure helpers for promotions (no Payload, no React: easy to test).
// Rule: a promotion is visible only while startsAt <= now < endsAt. Checked on EVERY query, no cron job.

export type PromoDates = { startsAt: string | Date; endsAt: string | Date }

/** True while the promotion runs. `endsAt` itself is already over; `startsAt` itself is already live. */
export function isPromoActive(p: PromoDates, now: Date = new Date()): boolean {
  const t = now.getTime()
  const start = new Date(p.startsAt).getTime()
  const end = new Date(p.endsAt).getTime()
  if (Number.isNaN(start) || Number.isNaN(end)) return false // broken dates: hide, never show by mistake
  return start <= t && t < end
}

/** Payload `where` that keeps only running promotions (same rule as isPromoActive, done in the database). */
export function activePromoWhere(now: Date = new Date()): { and: Record<string, { less_than_equal?: string; greater_than?: string }>[] } {
  const iso = now.toISOString()
  return {
    and: [{ startsAt: { less_than_equal: iso } }, { endsAt: { greater_than: iso } }],
  }
}

/** Safe https link for the map buttons: only http(s) is allowed (blocks javascript: links from the admin field). */
export function safeUrl(u: string | null | undefined): string | null {
  if (!u) return null
  try {
    const url = new URL(u)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : null
  } catch {
    return null
  }
}
