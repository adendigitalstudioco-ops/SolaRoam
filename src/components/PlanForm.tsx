import { useState } from 'react'
import { BedDouble, MapPin, Ticket, X } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { PLACES } from '../mock/places'
import {
  PLAN_CATEGORY_LABELS,
  type PlanCategory,
  type PlanItem,
  type Reservation,
  type ReservationKind,
} from '../mock/plans'

type Props = {
  mode: 'plan' | 'reservation'
  onClose: () => void
}

const KINDS: { key: ReservationKind; label: string; icon: typeof BedDouble }[] = [
  { key: 'otel', label: 'Hotel', icon: BedDouble },
  { key: 'bilet', label: 'Ticket', icon: Ticket },
  { key: 'mekan', label: 'Venue', icon: MapPin },
]

const CATEGORIES = Object.keys(PLAN_CATEGORY_LABELS) as PlanCategory[]

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-teal-600'

export default function PlanForm({ mode, onClose }: Props) {
  const addPlan = useAppStore((s) => s.addPlan)
  const addReservation = useAppStore((s) => s.addReservation)
  const showBanner = useAppStore((s) => s.showBanner)

  const [kind, setKind] = useState<ReservationKind>('otel')
  const [title, setTitle] = useState('')
  const [location, setLocation] = useState('')
  const [code, setCode] = useState('')
  const [checkIn, setCheckIn] = useState('2026-12-12T15:00')
  const [checkOut, setCheckOut] = useState('2026-12-15T11:00')
  const [transport, setTransport] = useState<'Plane' | 'Train' | 'Bus'>('Plane')
  const [departTime, setDepartTime] = useState('2026-12-14T08:45')
  const [gate, setGate] = useState('')
  const [flightNo, setFlightNo] = useState('')
  const [planDate, setPlanDate] = useState('2026-12-15')
  const [planTime, setPlanTime] = useState('10:00')
  const [category, setCategory] = useState<PlanCategory>('tur')
  const [placeId, setPlaceId] = useState(PLACES[0].id)

  const formatDateTime = (value: string) => {
    if (!value) return ''
    const date = new Date(value)
    return date.toLocaleString('en-US', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const handleSubmit = () => {
    if (mode === 'plan') {
      const place = PLACES.find((item) => item.id === placeId) ?? PLACES[0]
      const plan: PlanItem = {
        id: `plan-${Date.now()}`,
        date: planDate,
        time: planTime,
        title: title.trim() || place.name,
        placeName: place.name,
        category,
        reminder: true,
        placeId: place.id,
        lat: place.lat,
        lng: place.lng,
      }
      addPlan(plan)
      showBanner('Plan added to timeline', 'success')
      onClose()
      return
    }

    const fallbackTitle =
      kind === 'otel' ? 'New hotel reservation' : kind === 'bilet' ? 'New ticket' : 'New venue'
    const reservation: Reservation = {
      id: `res-${Date.now()}`,
      kind,
      title: title.trim() || fallbackTitle,
      location: location.trim() || 'Istanbul',
      code: code.trim() || `RS-${Math.floor(10000 + Math.random() * 89999)}`,
      checkIn: kind === 'otel' ? formatDateTime(checkIn) : undefined,
      checkOut: kind === 'otel' ? formatDateTime(checkOut) : undefined,
      transport: kind === 'bilet' ? transport : undefined,
      departTime: kind === 'bilet' ? formatDateTime(departTime) : undefined,
      gate: kind === 'bilet' ? gate.trim() || 'Gate A1' : undefined,
      flightNo: kind === 'bilet' ? flightNo.trim() || 'TK 000' : undefined,
    }
    addReservation(reservation)
    showBanner('Reservation added', 'success')
    onClose()
  }

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button className="absolute inset-0 bg-slate-900/40" onClick={onClose} aria-label="Close" />
      <div className="relative flex max-h-[88%] flex-col rounded-t-3xl bg-white shadow-[0_-8px_30px_rgba(15,23,42,0.25)]">
        <div className="flex items-center justify-between px-5 pb-2 pt-4">
          <h2 className="text-lg font-bold text-slate-800">
            {mode === 'plan' ? 'Add plan' : 'Add reservation'}
          </h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto px-5 pb-6">
          {mode === 'reservation' && (
            <>
              <div className="flex rounded-xl bg-slate-100 p-1">
                {KINDS.map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    onClick={() => setKind(key)}
                    className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold transition-colors ${
                      kind === key ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    <Icon size={15} />
                    {label}
                  </button>
                ))}
              </div>

              <div className="mt-3 space-y-2.5">
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    kind === 'otel' ? 'Hotel name' : kind === 'bilet' ? 'From → To' : 'Venue name'
                  }
                  className={inputClass}
                />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location"
                  className={inputClass}
                />

                {kind === 'otel' ? (
                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="text-[11px] font-medium text-slate-500">
                      Check-in
                      <input
                        type="datetime-local"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className={`mt-1 ${inputClass}`}
                      />
                    </label>
                    <label className="text-[11px] font-medium text-slate-500">
                      Check-out
                      <input
                        type="datetime-local"
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className={`mt-1 ${inputClass}`}
                      />
                    </label>
                  </div>
                ) : kind === 'bilet' ? (
                  <>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Plane', 'Train', 'Bus'] as const).map((item) => (
                        <button
                          key={item}
                          onClick={() => setTransport(item)}
                          className={`rounded-xl border py-2 text-xs font-semibold ${
                            transport === item
                              ? 'border-teal-600 bg-teal-50 text-teal-700'
                              : 'border-slate-200 text-slate-500'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                    <input
                      type="datetime-local"
                      value={departTime}
                      onChange={(e) => setDepartTime(e.target.value)}
                      className={inputClass}
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        value={gate}
                        onChange={(e) => setGate(e.target.value)}
                        placeholder="Gate / platform"
                        className={inputClass}
                      />
                      <input
                        value={flightNo}
                        onChange={(e) => setFlightNo(e.target.value)}
                        placeholder="Flight / route no"
                        className={inputClass}
                      />
                    </div>
                  </>
                ) : (
                  <input
                    type="date"
                    value={planDate}
                    onChange={(e) => setPlanDate(e.target.value)}
                    className={inputClass}
                  />
                )}

                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Reservation code (optional)"
                  className={inputClass}
                />
              </div>
            </>
          )}

          {mode === 'plan' && (
            <div className="mt-1 space-y-2.5">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Plan title"
                className={inputClass}
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PlanCategory)}
                className={inputClass}
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {PLAN_CATEGORY_LABELS[item]}
                  </option>
                ))}
              </select>
              <select
                value={placeId}
                onChange={(e) => setPlaceId(e.target.value)}
                className={inputClass}
              >
                {PLACES.map((place) => (
                  <option key={place.id} value={place.id}>
                    {place.name}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2.5">
                <label className="text-[11px] font-medium text-slate-500">
                  Date
                  <input
                    type="date"
                    value={planDate}
                    onChange={(e) => setPlanDate(e.target.value)}
                    className={`mt-1 ${inputClass}`}
                  />
                </label>
                <label className="text-[11px] font-medium text-slate-500">
                  Time
                  <input
                    type="time"
                    value={planTime}
                    onChange={(e) => setPlanTime(e.target.value)}
                    className={`mt-1 ${inputClass}`}
                  />
                </label>
              </div>
            </div>
          )}

          <button
            onClick={handleSubmit}
            className="mt-4 w-full rounded-2xl bg-teal-600 py-3 text-sm font-semibold text-white shadow-sm"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
