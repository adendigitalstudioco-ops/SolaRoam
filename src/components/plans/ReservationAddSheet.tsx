import { useState } from 'react'
import { BedDouble, Plane, Ticket, Utensils, type LucideIcon } from 'lucide-react'
import {
  shortDateTR,
  type Reservation,
  type ReservationKind,
} from '../../mock/plans'
import { useAppStore } from '../../store/useAppStore'
import SheetShell from './SheetShell'

type ReservationAddSheetProps = {
  onClose: () => void
}

type AddKind = Extract<ReservationKind, 'otel' | 'ucus' | 'bilet' | 'restoran'>

const KINDS: { key: AddKind; label: string; icon: LucideIcon }[] = [
  { key: 'otel', label: 'Hotel', icon: BedDouble },
  { key: 'ucus', label: 'Flight', icon: Plane },
  { key: 'bilet', label: 'Event Ticket', icon: Ticket },
  { key: 'restoran', label: 'Restaurant', icon: Utensils },
]

const inputClass =
  'w-full rounded-xl border border-white/70 bg-white/85 px-3 py-2.5 text-[13.5px] font-medium text-slate-800 outline-none transition-colors placeholder:font-normal placeholder:text-slate-400 focus:border-teal-600/70 focus:bg-white'

const labelClass = 'mb-1 block text-[11px] font-semibold tracking-wide text-slate-500'

export default function ReservationAddSheet({ onClose }: ReservationAddSheetProps) {
  const addReservation = useAppStore((s) => s.addReservation)
  const showBanner = useAppStore((s) => s.showBanner)

  const [kind, setKind] = useState<AddKind>('otel')
  const [title, setTitle] = useState('')
  const [location, setLocation] = useState('')

  const [checkIn, setCheckIn] = useState('2026-12-12')
  const [checkOut, setCheckOut] = useState('2026-12-15')
  const [room, setRoom] = useState('')

  const [airline, setAirline] = useState('')
  const [from, setFrom] = useState('IST')
  const [to, setTo] = useState('ADB')
  const [departTime, setDepartTime] = useState('08:40')
  const [arriveTime, setArriveTime] = useState('09:55')
  const [gate, setGate] = useState('')
  const [seat, setSeat] = useState('')

  const [date, setDate] = useState('2026-12-12')
  const [time, setTime] = useState('20:30')
  const [table, setTable] = useState('')
  const [code, setCode] = useState('')

  const canSave =
    kind === 'ucus' ? Boolean(from.trim() && to.trim()) : Boolean(title.trim())

  const handleSave = () => {
    if (!canSave) return

    let reservation: Reservation

    if (kind === 'otel') {
      reservation = {
        id: `res-${Date.now()}`,
        kind: 'otel',
        title: title.trim(),
        location: location.trim() || 'Istanbul',
        checkIn: shortDateTR(checkIn),
        checkOut: shortDateTR(checkOut),
        room: room.trim() || 'Room 101',
        code: code.trim() || `OT-${Math.floor(10000 + Math.random() * 89999)}`,
      }
    } else if (kind === 'ucus') {
      const fromCode = from.trim().toUpperCase()
      const toCode = to.trim().toUpperCase()
      reservation = {
        id: `res-${Date.now()}`,
        kind: 'ucus',
        title: `${fromCode} → ${toCode}${airline.trim() ? `, ${airline.trim()}` : ''}`,
        location: airline.trim() || 'Flight',
        departTime: departTime || '08:40',
        arriveTime: arriveTime || '09:55',
        gate: gate.trim() || 'Gate A1',
        seat: seat.trim() || '12A',
        code: code.trim() || `PNR ${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      }
    } else if (kind === 'restoran') {
      reservation = {
        id: `res-${Date.now()}`,
        kind: 'restoran',
        title: title.trim(),
        location: location.trim() || 'Istanbul',
        date: shortDateTR(date),
        time: time || '20:00',
        table: table.trim() || 'Table 1',
        code: code.trim() || `RS-${Math.floor(1000 + Math.random() * 8999)}`,
      }
    } else {
      reservation = {
        id: `res-${Date.now()}`,
        kind: 'bilet',
        title: title.trim(),
        location: location.trim() || 'Istanbul',
        date: shortDateTR(date),
        time: time || '20:00',
        code: code.trim() || `EB-${Math.floor(1000 + Math.random() * 8999)}`,
      }
    }

    addReservation(reservation)
    showBanner('Reservation added', 'success')
    onClose()
  }

  return (
    <SheetShell
      title="Add reservation"
      description="Choose a type, enter the details, and save."
      onClose={onClose}
    >
      <div className="flex gap-1 rounded-2xl border border-white/70 bg-white/55 p-1">
        {KINDS.map(({ key, label, icon: KindIcon }) => {
          const active = kind === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => setKind(key)}
              className={`flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-semibold transition-colors ${
                active ? 'bg-white text-teal-700 shadow-sm' : 'text-slate-500'
              }`}
            >
              <KindIcon size={17} />
              {label}
            </button>
          )
        })}
      </div>

      <div className="mt-3 space-y-2.5">
        {kind === 'ucus' ? (
          <>
            <label className="block">
              <span className={labelClass}>Airline</span>
              <input
                value={airline}
                onChange={(event) => setAirline(event.target.value)}
                placeholder="e.g. TK 2314"
                className={inputClass}
              />
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="block">
                <span className={labelClass}>From</span>
                <input
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                  placeholder="IST"
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className={labelClass}>To</span>
                <input
                  value={to}
                  onChange={(event) => setTo(event.target.value)}
                  placeholder="ADB"
                  className={inputClass}
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="block">
                <span className={labelClass}>Departure</span>
                <input
                  type="time"
                  value={departTime}
                  onChange={(event) => setDepartTime(event.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className={labelClass}>Arrival</span>
                <input
                  type="time"
                  value={arriveTime}
                  onChange={(event) => setArriveTime(event.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="block">
                <span className={labelClass}>Gate</span>
                <input
                  value={gate}
                  onChange={(event) => setGate(event.target.value)}
                  placeholder="Gate B12"
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className={labelClass}>Seat</span>
                <input
                  value={seat}
                  onChange={(event) => setSeat(event.target.value)}
                  placeholder="14A"
                  className={inputClass}
                />
              </label>
            </div>
            <label className="block">
              <span className={labelClass}>PNR</span>
              <input
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder="Reservation code"
                className={inputClass}
              />
            </label>
          </>
        ) : (
          <>
            <label className="block">
              <span className={labelClass}>
                {kind === 'otel'
                  ? 'Hotel name'
                  : kind === 'restoran'
                    ? 'Restaurant name'
                    : 'Event name'}
              </span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder={
                  kind === 'otel'
                    ? 'e.g. Pera Palas Hotel'
                    : kind === 'restoran'
                      ? 'e.g. Mikla Restaurant'
                      : 'e.g. Harbiye Open-Air Concert'
                }
                className={inputClass}
                autoFocus
              />
            </label>

            <label className="block">
              <span className={labelClass}>Location</span>
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="e.g. Beyoglu, Istanbul"
                className={inputClass}
              />
            </label>

            {kind === 'otel' ? (
              <div className="grid grid-cols-2 gap-2.5">
                <label className="block">
                  <span className={labelClass}>Check-in</span>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(event) => setCheckIn(event.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <span className={labelClass}>Check-out</span>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(event) => setCheckOut(event.target.value)}
                    className={inputClass}
                  />
                </label>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <label className="block">
                  <span className={labelClass}>
                    {kind === 'restoran' ? 'Date' : 'Event date'}
                  </span>
                  <input
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <span className={labelClass}>
                    {kind === 'restoran' ? 'Time' : 'Event time'}
                  </span>
                  <input
                    type="time"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    className={inputClass}
                  />
                </label>
              </div>
            )}

            {kind === 'otel' && (
              <label className="block">
                <span className={labelClass}>Room</span>
                <input
                  value={room}
                  onChange={(event) => setRoom(event.target.value)}
                  placeholder="Room 304"
                  className={inputClass}
                />
              </label>
            )}

            {kind === 'restoran' && (
              <label className="block">
                <span className={labelClass}>Table</span>
                <input
                  value={table}
                  onChange={(event) => setTable(event.target.value)}
                  placeholder="Table 7"
                  className={inputClass}
                />
              </label>
            )}

            <label className="block">
              <span className={labelClass}>Reservation code</span>
              <input
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder="Optional"
                className={inputClass}
              />
            </label>
          </>
        )}

        <button
          type="button"
          onClick={handleSave}
          disabled={!canSave}
          className={`mt-1 w-full rounded-2xl py-3 text-[14px] font-semibold text-white shadow-sm transition-colors ${
            canSave ? 'bg-teal-600 active:bg-teal-700' : 'cursor-not-allowed bg-slate-300'
          }`}
        >
          Save
        </button>
      </div>
    </SheetShell>
  )
}
