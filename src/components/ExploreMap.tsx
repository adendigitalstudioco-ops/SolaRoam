import { useMemo } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Icon from './Icon'
import OpenMap, { type MapMarkerSpec } from './OpenMap'
import type { ExploreItem } from '../data/explore'
import { CATEGORY_META } from '../data/explore'

type MarkerState = {
  favorite: boolean
  inPlan: boolean
  active: boolean
}

function badgeHtml() {
  const glyph = renderToStaticMarkup(<Icon name="check" size={9} strokeWidth={3.4} />)
  return `<span style="position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:9999px;background:#ffffff;box-shadow:0 2px 5px rgba(15,23,42,0.28);display:flex;align-items:center;justify-content:center;color:#0E7C86;line-height:0;">${glyph}</span>`
}

function markerHtml(item: ExploreItem, state: MarkerState) {
  const meta = CATEGORY_META[item.category]
  const glyph = renderToStaticMarkup(<Icon name={meta.icon} size={18} strokeWidth={2.1} />)
  const badge = state.inPlan || state.favorite ? badgeHtml() : ''
  const shadow = state.active
    ? '0 12px 28px rgba(15,23,42,0.52)'
    : '0 5px 14px rgba(15,23,42,0.3)'
  const scale = state.active ? 'scale(1.25)' : 'scale(1)'
  return `<div style="position:relative;transform:${scale};transform-origin:center;transition:transform 180ms ease;"><div style="width:36px;height:36px;border-radius:9999px;background:${meta.color};border:2px solid #ffffff;box-shadow:${shadow};display:flex;align-items:center;justify-content:center;color:#ffffff;">${glyph}</div>${badge}</div>`
}

export type ExploreFocus = {
  lat: number
  lng: number
  token: number
  id?: string
}

type ExploreMapProps = {
  items: ExploreItem[]
  center: { lat: number; lng: number }
  focus: ExploreFocus | null
  locked: boolean
  favoriteIds: string[]
  planIds: string[]
  onSelect: (item: ExploreItem) => void
}

export default function ExploreMap({
  items,
  center,
  focus,
  locked,
  favoriteIds,
  planIds,
  onSelect,
}: ExploreMapProps) {
  const activeId = focus?.id ?? null

  const markers = useMemo<MapMarkerSpec[]>(
    () =>
      items.map((item) => ({
        id: item.id,
        lat: item.lat,
        lng: item.lng,
        html: markerHtml(item, {
          favorite: favoriteIds.includes(item.id),
          inPlan: planIds.includes(item.id),
          active: activeId === item.id,
        }),
        onClick: () => onSelect(item),
      })),
    [items, favoriteIds, planIds, activeId, onSelect],
  )

  return (
    <div
      className="absolute inset-0 z-0 isolate"
      style={{ pointerEvents: locked ? 'none' : 'auto' }}
    >
      <OpenMap
        center={center}
        zoom={13}
        markers={markers}
        focus={focus}
        locked={locked}
        className="h-full w-full"
      />
      <span
        className="pointer-events-none absolute bottom-2 left-3 z-[1] select-none text-[9px] font-medium text-slate-600"
        style={{ opacity: 0.55 }}
      >
        © OpenStreetMap · OpenFreeMap
      </span>
    </div>
  )
}
