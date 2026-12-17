// Generates the demo floor plans (public/floors/floor-N.svg). Run: node scripts/gen-floor-svgs.mjs
// Every room is a <rect id="F1-07" class="unit">: the id MUST equal units.code in the database.
// Real plans drawn later in Inkscape/Figma only need to keep the same id rule.
import { mkdirSync, writeFileSync } from 'node:fs'

const rooms = { 1: 12, 2: 10, 3: 12 } // rooms per floor (some stay vacant in the demo)
const W = 1000, H = 700

function layout(n) {
  const top = Math.ceil(n * 0.4), bottom = Math.ceil(n * 0.4), mid = n - top - bottom
  const out = []
  const row = (count, y, h, x0, x1) => {
    const w = (x1 - x0) / count
    for (let i = 0; i < count; i++) out.push({ x: x0 + i * w + 4, y, w: w - 8, h })
  }
  row(top, 60, 190, 40, 960)
  if (mid > 0) row(mid, 280, 140, 200, 800)
  row(bottom, 450, 190, 40, 960)
  return out
}

mkdirSync('public/floors', { recursive: true })
for (const [level, n] of Object.entries(rooms)) {
  const rects = layout(n)
    .map((r, i) => {
      const code = `F${level}-${String(i + 1).padStart(2, '0')}`
      const cx = r.x + r.w / 2, cy = r.y + r.h / 2
      return `<rect id="${code}" class="unit" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="6"/>\n<text class="code" x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" aria-hidden="true" pointer-events="none">${code}</text>`
    })
    .join('\n')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Floor ${level}">
<rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="14" fill="#f1f1ea" stroke="#c9c9bf" stroke-width="3"/>
<g id="rooms">
${rects}
</g>
</svg>
`
  writeFileSync(`public/floors/floor-${level}.svg`, svg)
  console.log(`floor-${level}.svg: ${n} rooms`)
}
