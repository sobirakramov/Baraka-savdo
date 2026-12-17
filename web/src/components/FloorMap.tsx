'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { TransformComponent, TransformWrapper, type ReactZoomPanPinchRef } from 'react-zoom-pan-pinch'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { unitIndex, type MapStore } from '@/lib/map'

export type MapFloor = { level: number; name: string; svg: string }
export type MapCategory = { slug: string; name: string }

export function FloorMap(props: {
  floors: MapFloor[]
  stores: MapStore[]
  categories: MapCategory[]
  initialLevel: number
  initialStore?: string
  initialCategory?: string
}) {
  const t = useTranslations('Map')
  const { floors, stores, categories } = props
  const [level, setLevel] = useState(props.initialLevel)
  const [selected, setSelected] = useState<string | null>(props.initialStore ?? null)
  const [category, setCategory] = useState(props.initialCategory ?? '')
  const box = useRef<HTMLDivElement>(null)
  const zoom = useRef<ReactZoomPanPinchRef>(null)
  const down = useRef<{ x: number; y: number } | null>(null)

  const floor = floors.find((f) => f.level === level) ?? floors[0]
  const { byUnit } = useMemo(() => unitIndex(stores), [stores])
  const current = stores.find((s) => s.slug === selected) ?? null
  const matches = useMemo(
    () => (category ? stores.filter((s) => s.categorySlug === category && s.level === floor.level) : []),
    [stores, category, floor.level],
  )

  // Paint the rooms (classes, roles, labels) after the SVG or the selection changes.
  useEffect(() => {
    const svg = box.current?.querySelector('svg')
    if (!svg) return
    const matchCodes = new Set(matches.map((s) => s.unitCode))
    svg.querySelectorAll<SVGElement>('.unit').forEach((el) => {
      const store = byUnit.get(el.id)
      el.classList.toggle('occupied', !!store)
      el.classList.toggle('selected', !!current && current.unitCode === el.id)
      el.classList.toggle('match', matchCodes.has(el.id))
      el.classList.toggle('dim', !!category && !matchCodes.has(el.id))
      el.setAttribute('role', 'button')
      el.setAttribute('tabindex', '0')
      el.setAttribute('aria-label', store ? `${store.name}, ${store.categoryName ?? ''}, ${t('room', { code: el.id })}` : `${t('vacant')}, ${t('room', { code: el.id })}`)
      el.setAttribute('aria-pressed', String(!!current && current.unitCode === el.id))
    })
    // marker (pin) on the selected room
    svg.querySelectorAll('.pin').forEach((n) => n.remove())
    if (current && current.level === floor.level) {
      const room = svg.querySelector<SVGGraphicsElement>(`[id="${current.unitCode}"]`)
      if (room) {
        const b = room.getBBox()
        const pin = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
        pin.setAttribute('class', 'pin')
        pin.setAttribute('cx', String(b.x + b.width / 2))
        pin.setAttribute('cy', String(b.y + 22))
        pin.setAttribute('r', '12')
        svg.appendChild(pin)
      }
    }
  }, [floor.level, byUnit, current, matches, category, t])

  // Zoom to the selected room.
  useEffect(() => {
    if (!current || current.level !== floor.level) return
    const id = setTimeout(() => {
      const el = box.current?.querySelector<HTMLElement>(`[id="${current.unitCode}"]`)
      if (el) zoom.current?.zoomToElement(el, 2, 400)
    }, 50)
    return () => clearTimeout(id)
  }, [current, floor.level])

  // Keep the address bar shareable: /map?store=...&floor=...&category=...
  useEffect(() => {
    const q = new URLSearchParams()
    if (current) q.set('store', current.slug)
    else q.set('floor', String(floor.level))
    if (category) q.set('category', category)
    window.history.replaceState(null, '', `${window.location.pathname}?${q}`)
  }, [current, floor.level, category])

  const pick = useCallback((target: EventTarget | null) => {
    const el = (target as Element | null)?.closest?.('.unit')
    if (!el) return
    const store = byUnit.get(el.id)
    setSelected(store ? store.slug : null)
  }, [byUnit])

  return (
    <div>
      <div className="map-tabs" role="group" aria-label={t('floors')}>
        {floors.map((f) => (
          <button key={f.level} type="button" aria-pressed={f.level === floor.level} onClick={() => { setLevel(f.level); setSelected(null) }}>
            {f.name}
          </button>
        ))}
      </div>
      <div className="map-filter">
        <label>
          <span className="meta">{t('category')}: </span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">{t('allCategories')}</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        {category && <p className="meta" aria-live="polite">{t('highlighted', { count: matches.length })}</p>}
      </div>
      <p className="meta">{t('hint')}</p>
      <div
        className="map-box"
        ref={box}
        onPointerDown={(e) => { down.current = { x: e.clientX, y: e.clientY } }}
        onClick={(e) => {
          const d = down.current
          if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) return // it was a drag, not a tap
          pick(e.target)
        }}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e.target) } }}
      >
        <TransformWrapper ref={zoom} minScale={1} maxScale={6} doubleClick={{ disabled: true }} centerOnInit>
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              <div className="map-tools">
                <button type="button" onClick={() => zoomIn()} aria-label={t('zoomIn')}>+</button>
                <button type="button" onClick={() => zoomOut()} aria-label={t('zoomOut')}>−</button>
                <button type="button" onClick={() => resetTransform()} aria-label={t('resetZoom')}>⟲</button>
              </div>
              <TransformComponent wrapperStyle={{ width: '100%' }} contentStyle={{ width: '100%' }}>
                {/* The SVG comes from our own file in /public/floors (trusted), never from user input. */}
                <div key={floor.level} style={{ width: '100%' }} dangerouslySetInnerHTML={{ __html: floor.svg }} />
              </TransformComponent>
            </>
          )}
        </TransformWrapper>
      </div>
      {current && (
        <div className="map-card" role="status">
          <h2>{current.name}</h2>
          <p className="meta">{[current.categoryName, t('room', { code: current.unitCode })].filter(Boolean).join(' · ')}</p>
          <div className="row">
            <Link className="btn" href={`/stores/${current.slug}`}>{t('details')}</Link>
            <button type="button" onClick={() => setSelected(null)}>{t('close')}</button>
          </div>
        </div>
      )}
    </div>
  )
}
