import { readFileSync } from 'fs'
import { describe, expect, it } from 'vitest'
import { floors, stores, unitCodeFor } from '@/seed/demo-data'
import { checkPlan, extractUnitIds, unitIndex, type MapStore } from '@/lib/map'

const svgOf = (level: number) => readFileSync(`public/floors/floor-${level}.svg`, 'utf8')
const demo: MapStore[] = stores.map((s, i) => ({
  slug: s.name, name: s.name, categorySlug: s.category, categoryName: null, unitCode: unitCodeFor(i), level: s.floor,
}))

describe('floor plans vs demo stores', () => {
  for (const f of floors) {
    it(`floor ${f.level}: every store's room exists in the SVG, ids are unique`, () => {
      const ids = extractUnitIds(svgOf(f.level))
      const onFloor = demo.filter((s) => s.level === f.level)
      const r = checkPlan(ids, onFloor)
      expect(r.missing).toEqual([]) // a store pointing at a missing room would show nothing
      expect(r.duplicates).toEqual([]) // duplicate ids would highlight the wrong room
      expect(ids.every((id) => id.startsWith(`F${f.level}-`))).toBe(true)
      // vacant rooms are allowed; printed for the developer
      console.log(`floor ${f.level} vacant rooms:`, r.vacant.join(', ') || 'none')
    })
  }
  it('no two stores share one room', () => {
    expect(unitIndex(demo).conflicts).toEqual([])
  })
})

describe('extractUnitIds', () => {
  it('reads only elements with class unit', () => {
    expect(extractUnitIds('<g id="rooms"><rect id="A-1" class="unit"/><rect id="x" class="wall"/></g>')).toEqual(['A-1'])
  })
})
