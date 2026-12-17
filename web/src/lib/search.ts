// Search normalisation: any text (uz-Latin, uz-Cyrillic, ru) -> one plain Latin form.
// The same function is used when SAVING a store's search_text and when reading the visitor's query,
// so "Обувь" and "obuv" meet in the middle.

const CYRILLIC_TO_LATIN: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f',
  х: 'x', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya',
  // Uzbek Cyrillic extras
  ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h', ң: 'ng',
}

export function normalizeSearch(input: string): string {
  const lower = input.toLowerCase()
  let out = ''
  for (const ch of lower) out += CYRILLIC_TO_LATIN[ch] ?? ch
  return out
    .replace(/[ʻʼ’‘`´']/g, '') // o', o‘, oʻ -> o
    .replace(/h/g, 'x') // uz: h/x spelling differs between people; one form is enough for search
    .replace(/yo/g, 'o') // ё vs ё/о spelling
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Every word of the query must appear somewhere in the stored search_text. */
export function matchesQuery(searchText: string, query: string): boolean {
  const tokens = normalizeSearch(query).split(' ').filter(Boolean)
  return tokens.every((t) => searchText.includes(t))
}

export function buildSearchText(parts: Array<string | null | undefined>): string {
  return normalizeSearch(parts.filter(Boolean).join(' '))
}
