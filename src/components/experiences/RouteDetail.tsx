import { useEffect, useMemo, useRef, useState } from 'react'
import { CalendarDays, ChevronRight, Clock, Flag, Footprints, X } from 'lucide-react'
import { renderToStaticMarkup } from 'react-dom/server'
import Portal from '../Portal'
import Icon from '../Icon'
import OpenMap, { type MapMarkerSpec } from '../OpenMap'
import { ANIMATIONS_ENABLED } from '../StepTransition'
import type { ExploreCategory } from '../../data/explore'
import { CATEGORY_META } from '../../data/explore'
import type { ExperiencePlace, ExperienceRoute } from '../../data/experiences'

function markerHtml(category: ExploreCategory) {
  const meta = CATEGORY_META[category]
  const glyph = renderToStaticMarkup(<Icon name={meta.icon} size={15} strokeWidth={2.2} />)
  return `<div style="width:30px;height:30px;border-radius:9999px;background:${meta.color};border:2.5px solid #ffffff;box-shadow:0 4px 12px rgba(15,23,42,0.38);display:flex;align-items:center;justify-content:center;color:#ffffff;">${glyph}</div>`
}

function popupHtml(place: ExperiencePlace) {
  return `<div style="min-width:110px;font-family:inherit;"><p style="margin:0;font-size:12.5px;font-weight:700;color:#1e293b;">${place.name}</p><p style="margin:2px 0 0;font-size:11px;font-weight:600;color:#b45309;">Rating ${Math.round(place.rating)} / 5</p></div>`
}

function InfoCell({
  icon: CellIcon,
  label,
  value,
}: {
  icon: typeof Clock
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/75 px-3 py-2">
      <p className="flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
        <CellIcon size={12} />
        {label}
      </p>
      <p className="mt-0.5 text-[13px] font-bold text-slate-800">{value}</p>
    </div>
  )
}

export default function RouteDetail({
  route,
  places,
  onClose,
}: {
  route: ExperienceRoute
  places: ExperiencePlace[]
  onClose: () => void
}) {
  const [visible, setVisible] = useState(false)
  const [closing, setClosing] = useState(false)
  const closeTimer = useRef<number | undefined>(undefined)

  const animations =
    ANIMATIONS_ENABLED &&
    typeof window !== 'undefined' &&
    !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!animations) {
      setVisible(true)
      return
    }
    const frame = window.requestAnimationFrame(() => setVisible(true))
    return () => window.cancelAnimationFrame(frame)
  }, [animations])

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
    },
    [],
  )

  const requestClose = () => {
    if (closing) return
    setClosing(true)
    setVisible(false)
    const delay = animations ? 220 : 0
    if (delay === 0) {
      onClose()
      return
    }
    closeTimer.current = window.setTimeout(onClose, delay)
  }

  const stops = route.stops
    .map((id) => places.find((place) => place.id === id))
    .filter((place): place is ExperiencePlace => place !== undefined)

  const markers = stops.length > 0 ? stops : places
  const center = route.path[0] ?? { lat: 41.0082, lng: 28.9784 }
  const letters = 'ABCDEFGH'

  const markerSpecs = useMemo<MapMarkerSpec[]>(
    () =>
      markers.map((place) => ({
        id: place.id,
        lat: place.lat,
        lng: place.lng,
        html: markerHtml(place.category),
        popup: popupHtml(place),
      })),
    [markers],
  )

  return (
    <Portal>
      <div
        className="absolute inset-0 z-[140] flex flex-col bg-[#f4f3f0]"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(8px)',
          transition: animations
            ? `opacity ${closing ? 220 : 280}ms ${closing ? 'ease-in' : 'ease-out'}, transform ${
                closing ? 220 : 280
              }ms ${closing ? 'ease-in' : 'ease-out'}`
            : 'none',
        }}
      >
        <div className="flex shrink-0 items-center gap-2 px-4 pt-[var(--safe-top)] pb-2.5">
          <button
            type="button"
            aria-label="Close"
            onClick={requestClose}
            className="glass glass--pill app-press flex h-9 w-9 shrink-0 items-center justify-center text-[#0a5e66]"
          >
            <X size={18} />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-teal-700">
              Route
            </p>
            <h2 className="truncate text-[15.5px] font-bold tracking-tight text-slate-800">
              {route.title}
            </h2>
          </div>
          <span className="app-chip shrink-0">{route.date}</span>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
          <div className="relative h-[220px] overflow-hidden rounded-2xl border border-white/70 shadow-[0_16px_34px_-22px_rgba(15,23,42,0.65)]">
            <OpenMap
              center={center}
              zoom={13}
              markers={markerSpecs}
              route={route.path}
              fitRoute
              scrollZoom={false}
              className="h-full w-full"
            />
            <span className="pointer-events-none absolute right-2 top-2 z-[400] rounded-full bg-white/85 px-2 py-0.5 text-[9px] font-semibold text-slate-600 backdrop-blur">
              Route map
            </span>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[12.5px] font-bold text-slate-800">Places visited</h3>
              <span className="text-[10.5px] font-semibold text-slate-400">
                {stops.length} stops
              </span>
            </div>
            <div className="mt-2 flex items-center gap-1.5 overflow-x-auto pb-1">
              {stops.map((place, index) => (
                <div key={place.id} className="flex shrink-0 items-center gap-1.5">
                  <span className="flex items-center gap-1.5 rounded-full border border-white/75 bg-white/80 px-2.5 py-1.5 shadow-[0_6px_14px_-12px_rgba(15,23,42,0.6)]">
                    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-teal-600 text-[9px] font-bold text-white">
                      {letters[index] ?? index + 1}
                    </span>
                    <span className="whitespace-nowrap text-[11px] font-semibold text-slate-700">
                      {place.name}
                    </span>
                  </span>
                  {index < stops.length - 1 && (
                    <ChevronRight size={13} className="shrink-0 text-slate-400" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <InfoCell
              icon={Footprints}
              label="Walked"
              value={`${route.distanceKm.toLocaleString('en-US', {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })} km`}
            />
            <InfoCell icon={CalendarDays} label="Date" value={route.date} />
            <InfoCell icon={Flag} label="Start" value={route.startTime} />
            <InfoCell icon={Clock} label="End" value={route.endTime} />
          </div>
        </div>
      </div>
    </Portal>
  )
}
