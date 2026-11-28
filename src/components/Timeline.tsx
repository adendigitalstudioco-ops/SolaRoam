import { useMemo, useState } from 'react'
import {
  Bell,
  BellOff,
  Landmark,
  Map as MapIcon,
  MapPin,
  Plane,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import OpenMap, { type MapMarkerSpec } from './OpenMap'
import { useAppStore } from '../store/useAppStore'
import { dayLabel, type PlanCategory, type PlanItem } from '../mock/plans'

const CATEGORY_ICONS = {
  tur: MapPin,
  muze: Landmark,
  yemek: UtensilsCrossed,
  ulasim: Plane,
  alisveris: ShoppingBag,
}

const CATEGORY_STYLES: Record<PlanCategory, string> = {
  tur: 'bg-teal-50 text-teal-600',
  muze: 'bg-violet-50 text-violet-600',
  yemek: 'bg-amber-50 text-amber-600',
  ulasim: 'bg-sky-50 text-sky-600',
  alisveris: 'bg-rose-50 text-rose-600',
}

function numberedHtml(index: number) {
  return `<div style="width:28px;height:28px;border-radius:9999px;background:#0d9488;border:3px solid #fff;box-shadow:0 1px 6px rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:700;">${index}</div>`
}

function popupHtml(plan: PlanItem) {
  return `<div style="min-width:110px;font-family:inherit;"><p style="margin:0;font-size:12px;font-weight:700;color:#1e293b;">${plan.title}</p><p style="margin:2px 0 0;font-size:11px;font-weight:600;color:#0f766e;">${plan.time}</p></div>`
}

function sortPlans(plans: PlanItem[]) {
  return [...plans].sort((a, b) =>
    a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date),
  )
}

export default function Timeline() {
  const plans = useAppStore((s) => s.plans)
  const toggleReminder = useAppStore((s) => s.toggleReminder)
  const [showMap, setShowMap] = useState(false)

  const ordered = useMemo(() => sortPlans(plans), [plans])
  const groups = useMemo(() => {
    const map = new Map<string, PlanItem[]>()
    ordered.forEach((plan) => {
      const list = map.get(plan.date) ?? []
      list.push(plan)
      map.set(plan.date, list)
    })
    return [...map.entries()]
  }, [ordered])

  const center = ordered.length
    ? { lat: ordered[0].lat, lng: ordered[0].lng }
    : { lat: 41.0082, lng: 28.9784 }

  const markerSpecs = useMemo<MapMarkerSpec[]>(
    () =>
      ordered.map((plan, index) => ({
        id: plan.id,
        lat: plan.lat,
        lng: plan.lng,
        html: numberedHtml(index + 1),
        popup: popupHtml(plan),
      })),
    [ordered],
  )

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{ordered.length} stops planned</p>
        <button
          onClick={() => setShowMap((value) => !value)}
          className="flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white"
        >
          {showMap ? <X size={14} /> : <MapIcon size={14} />}
          {showMap ? 'Close map' : 'Show on map'}
        </button>
      </div>

      {showMap && (
        <div className="mt-3 h-56 overflow-hidden rounded-2xl border border-slate-200">
          <OpenMap
            center={center}
            zoom={12}
            markers={markerSpecs}
            route={ordered.map((plan) => ({ lat: plan.lat, lng: plan.lng }))}
            className="h-full w-full"
          />
        </div>
      )}

      <div className="mt-4 space-y-5">
        {groups.map(([date, items]) => (
          <div key={date}>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal-600" />
              <h3 className="text-sm font-bold capitalize text-slate-800">{dayLabel(date)}</h3>
            </div>
            <div className="relative ml-1 border-l-2 border-dashed border-slate-200 pl-4">
              <div className="space-y-2.5">
                {items.map((plan) => {
                  const Icon = CATEGORY_ICONS[plan.category]
                  return (
                    <div
                      key={plan.id}
                      className="relative rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"
                    >
                      <span className="absolute -left-[23px] top-5 h-2.5 w-2.5 rounded-full border-2 border-white bg-teal-600" />
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${CATEGORY_STYLES[plan.category]}`}
                        >
                          <Icon size={17} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-teal-600">{plan.time}</p>
                          <p className="truncate text-sm font-semibold text-slate-800">{plan.title}</p>
                          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                            <MapPin size={11} />
                            {plan.placeName}
                          </p>
                        </div>
                        <button
                          onClick={() => toggleReminder(plan.id)}
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                            plan.reminder
                              ? 'bg-amber-50 text-amber-600'
                              : 'bg-slate-100 text-slate-400'
                          }`}
                          title={plan.reminder ? 'Reminder on' : 'Reminder off'}
                        >
                          {plan.reminder ? <Bell size={16} /> : <BellOff size={16} />}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        ))}
        {groups.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-8 text-center">
            <p className="text-sm font-semibold text-slate-800">No plans yet</p>
            <p className="mt-1 text-xs text-slate-500">Add plans to build your route day by day.</p>
          </div>
        )}
      </div>
    </div>
  )
}
