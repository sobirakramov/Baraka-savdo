import { describe, expect, it } from 'vitest'
import { categories, floors, stores } from '@/seed/demo-data'

describe('demo data', () => {
  it('has 3 floors, 8–10+ categories and 25–30 stores', () => {
    expect(floors).toHaveLength(3)
    expect(categories.length).toBeGreaterThanOrEqual(8)
    expect(stores.length).toBeGreaterThanOrEqual(25)
    expect(stores.length).toBeLessThanOrEqual(30)
  })
  it('every store points to an existing category and floor, names are unique', () => {
    const cats = new Set(categories.map((c) => c.slug))
    const levels = new Set(floors.map((f) => f.level))
    for (const s of stores) {
      expect(cats.has(s.category)).toBe(true)
      expect(levels.has(s.floor)).toBe(true)
    }
    expect(new Set(stores.map((s) => s.name)).size).toBe(stores.length)
  })
})
