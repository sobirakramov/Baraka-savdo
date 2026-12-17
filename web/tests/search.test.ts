import { describe, expect, it } from 'vitest'
import { buildSearchText, matchesQuery, normalizeSearch } from '@/lib/search'

// What a shoe-category store stores (category names in both languages + keywords).
const shoeStore = buildSearchText(['Sport Oyoq', 'Oyoq kiyim', 'Обувь', 'poyabzal tufli krossovka'])

describe('normalizeSearch', () => {
  it('turns Cyrillic and Latin spellings into the same text', () => {
    expect(normalizeSearch('Оёқ кийим')).toBe(normalizeSearch('oyoq kiyim'))
    expect(normalizeSearch("O'zbek")).toBe(normalizeSearch('Ўзбек'))
  })
})

describe('catalog search', () => {
  it.each(['Обувь', 'oyoq kiyim', 'оёқ кийим', 'ОБУВЬ', "poyabzal"])('"%s" finds the shoe store', (q) => {
    expect(matchesQuery(shoeStore, q)).toBe(true)
  })
  it('does not match an unrelated word', () => {
    expect(matchesQuery(shoeStore, 'kosmetika')).toBe(false)
  })
  it('empty query matches everything', () => {
    expect(matchesQuery(shoeStore, '   ')).toBe(true)
  })
})
