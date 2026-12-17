// Pure helpers for the floor map (no React, easy to test).

/** All room ids in a floor SVG (every element with class "unit"). */
export function extractUnitIds(svg: string): string[] {
  const ids: string[] = []
  for (const m of svg.matchAll(/<[a-z]+\b[^>]*>/gi)) {
    const tag = m[0]
    if (!/\bclass="[^"]*\bunit\b[^"]*"/.test(tag)) continue
    const id = /\bid="([^"]+)"/.exec(tag)
    if (id) ids.push(id[1])
  }
  return ids
}

export type MapStore = {
  slug: string
  name: string
  categorySlug: string | null
  categoryName: string | null
  unitCode: string
  level: number
}

/** Rooms that exist in the SVG but have no store (vacant) and stores whose room is missing from the SVG. */
export function checkPlan(svgIds: string[], stores: Pick<MapStore, 'unitCode'>[]) {
  const used = new Set(stores.map((s) => s.unitCode))
  const have = new Set(svgIds)
  return {
    vacant: svgIds.filter((id) => !used.has(id)),
    missing: [...used].filter((c) => !have.has(c)),
    duplicates: svgIds.filter((id, i) => svgIds.indexOf(id) !== i),
  }
}

/** Which store sits in which room. Two stores in one room would show the wrong store, so it is reported. */
export function unitIndex(stores: MapStore[]): { byUnit: Map<string, MapStore>; conflicts: string[] } {
  const byUnit = new Map<string, MapStore>()
  const conflicts: string[] = []
  for (const s of stores) {
    if (byUnit.has(s.unitCode)) conflicts.push(s.unitCode)
    else byUnit.set(s.unitCode, s)
  }
  return { byUnit, conflicts }
}
