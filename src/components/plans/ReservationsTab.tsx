import { useMemo, useState, type CSSProperties } from 'react'
import {
  Bed,
  BedDouble,
  Calendar,
  Car,
  ChevronDown,
  ChevronUp,
  MapPin,
  Navigation,
  Plane,
  Plus,
  Search,
  Ticket,
  Utensils,
  type LucideIcon,
} from 'lucide-react'
import type { Reservation, ReservationKind } from '../../mock/plans'
import { useAppStore } from '../../store/useAppStore'
import ReservationAddSheet from './ReservationAddSheet'
import SheetShell from './SheetShell'

const KIND_ICON: Record<ReservationKind, LucideIcon> = {
  otel: BedDouble,
  ucus: Plane,
  arac: Car,
  restoran: Utensils,
  bilet: Ticket,
  mekan: BedDouble,
}

type CategoryKey = 'otel' | 'ucus' | 'restoran' | 'etkinlik'

const CATEGORY_CHIPS: { key: 'all' | CategoryKey; label: string; icon?: LucideIcon }[] = [
  { key: 'otel', label: 'Hotel', icon: Bed },
  { key: 'ucus', label: 'Flight', icon: Plane },
  { key: 'restoran', label: 'Restaurant', icon: Utensils },
  { key: 'etkinlik', label: 'Event', icon: Ticket },
  { key: 'all', label: 'All' },
]

const SECTIONS: {
  key: CategoryKey
  label: string
  icon: LucideIcon
  iconClass: string
}[] = [
  { key: 'otel', label: 'Hotel Reservations', icon: Bed, iconClass: 'text-teal-600' },
  { key: 'ucus', label: 'Flight Reservations', icon: Plane, iconClass: 'text-sky-600' },
  {
    key: 'restoran',
    label: 'Restaurant Reservations',
    icon: Utensils,
    iconClass: 'text-rose-600',
  },
  { key: 'etkinlik', label: 'Event Reservations', icon: Ticket, iconClass: 'text-violet-600' },
]

function categoryFor(kind: ReservationKind): CategoryKey {
  if (kind === 'otel' || kind === 'ucus' || kind === 'restoran') return kind
  return 'etkinlik'
}

function compactDate(date?: string): string {
  if (!date) return '—'
  const parts = date.split(/\s*[–-]\s*/)
  if (parts.length === 2) {
    const start = parts[0].match(/^(\d+)\s*(.*)$/)
    const end = parts[1].match(/^(\d+)\s*(.*)$/)
    if (start && end) return `${start[1]}–${end[1]} ${end[2] || start[2]}`.trim()
  }
  return date
}

function compactTime(time?: string): string {
  if (!time) return ''
  return time.replace(/\s*[–-]\s*/g, '–')
}

type InfoLine = { icon?: LucideIcon; text: string }

const glassActionStyle: CSSProperties = {
  background: 'rgba(255,255,255,0.18)',
  backdropFilter: 'blur(14px) saturate(160%)',
  WebkitBackdropFilter: 'blur(14px) saturate(160%)',
  border: '1px solid rgba(255,255,255,0.6)',
  boxShadow:
    'inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -1px 0 rgba(255,255,255,0.15), 0 6px 16px -10px rgba(30,42,74,0.55)',
}

function detailLines(reservation: Reservation): { label: string; value: string }[] {
  const rows: { label: string; value: string }[] = []
  if (reservation.location) rows.push({ label: 'Location', value: reservation.location })
  if (reservation.kind === 'otel') {
    rows.push({ label: 'Check-in', value: reservation.checkIn ?? '—' })
    rows.push({ label: 'Check-out', value: reservation.checkOut ?? '—' })
    if (reservation.room) rows.push({ label: 'Room', value: reservation.room })
  } else if (reservation.kind === 'ucus') {
    rows.push({ label: 'Departure', value: reservation.departTime ?? '—' })
    rows.push({ label: 'Arrival', value: reservation.arriveTime ?? '—' })
    if (reservation.gate) rows.push({ label: 'Gate', value: reservation.gate })
    if (reservation.seat) rows.push({ label: 'Seat', value: reservation.seat })
  } else {
    if (reservation.date) rows.push({ label: 'Date', value: reservation.date })
    if (reservation.time) rows.push({ label: 'Time', value: reservation.time })
    if (reservation.table) rows.push({ label: 'Table', value: reservation.table })
  }
  if (reservation.code) rows.push({ label: 'Reservation code', value: reservation.code })
  return rows
}

function cardContent(reservation: Reservation): {
  title: string
  lines: InfoLine[]
  action: { icon: LucideIcon; label: string }
} {
  if (reservation.kind === 'otel') {
    return {
      title: reservation.title,
      lines: [
        {
          icon: MapPin,
          text: `Check-in ${reservation.checkIn ?? '—'} – Check-out ${reservation.checkOut ?? '—'}`,
        },
      ],
      action: { icon: MapPin, label: 'Details' },
    }
  }

  if (reservation.kind === 'ucus') {
    const city = reservation.title.split(',')[0].trim()
    return {
      title: city,
      lines: [
        { text: reservation.location },
        { text: `Departure ${reservation.departTime ?? '—'} – Arrival ${reservation.arriveTime ?? '—'}` },
      ],
      action: { icon: Plane, label: 'Details' },
    }
  }

  if (reservation.kind === 'restoran') {
    return {
      title: reservation.title,
      lines: [
        {
          icon: Calendar,
          text: [reservation.date, reservation.time].filter(Boolean).join(' · ') || 'No date',
        },
      ],
      action: { icon: Navigation, label: 'Directions' },
    }
  }

  return {
    title: reservation.title,
    lines: [
      {
        icon: Calendar,
        text:
          [compactDate(reservation.date), compactTime(reservation.time)]
            .filter(Boolean)
            .join(' · ') || 'No date',
      },
    ],
    action: { icon: Ticket, label: 'Ticket' },
  }
}

export default function ReservationsTab() {
  const reservations = useAppStore((s) => s.reservations)
  const [query, setQuery] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<'all' | CategoryKey>('all')
  const [collapsed, setCollapsed] = useState<Partial<Record<CategoryKey, boolean>>>({})
  const [detail, setDetail] = useState<Reservation | null>(null)

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('en-US')
    if (!needle) return reservations
    return reservations.filter((reservation) =>
      [reservation.title, reservation.location, reservation.code].some((value) =>
        value.toLocaleLowerCase('en-US').includes(needle),
      ),
    )
  }, [reservations, query])

  const sections = useMemo(
    () =>
      SECTIONS.map((section) => ({
        ...section,
        items: filtered.filter((reservation) => categoryFor(reservation.kind) === section.key),
      })).filter(
        (section) =>
          section.items.length > 0 &&
          (activeCategory === 'all' || activeCategory === section.key),
      ),
    [filtered, activeCategory],
  )

  const toggleSection = (key: CategoryKey) =>
    setCollapsed((current) => ({ ...current, [key]: !current[key] }))

  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="glass glass--pill flex h-10 min-w-0 flex-1 items-center gap-2 px-3.5 transition-colors focus-within:border-teal-600/40">
          <Search size={17} className="shrink-0 text-slate-500" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search reservations"
            aria-label="Search reservations"
            className="min-w-0 flex-1 appearance-none bg-transparent text-[13.5px] font-medium text-slate-800 shadow-none outline-none placeholder:font-normal placeholder:text-slate-500 focus:outline-none focus:ring-0"
            style={{ WebkitTapHighlightColor: 'transparent', outline: 'none', boxShadow: 'none' }}
          />
        </div>
        <button
          type="button"
          aria-label="Add reservation"
          onClick={() => setFormOpen(true)}
          className="glass glass--pill app-press flex h-10 w-10 shrink-0 items-center justify-center text-[#0a5e66]"
        >
          <Plus size={19} strokeWidth={2.1} />
        </button>
      </div>

      <div className="mt-3 flex items-center gap-[3px]">
        {CATEGORY_CHIPS.map(({ key, label, icon: ChipIcon }) => {
          const active = activeCategory === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveCategory(key)}
              aria-pressed={active}
              className={`app-press flex h-8 min-w-0 flex-1 items-center justify-center gap-[3px] whitespace-nowrap rounded-full border border-white/60 px-0.5 text-[11px] font-semibold leading-none ${
                active
                  ? 'teal-glass relative bg-gradient-to-r from-[#2DBDAE] to-[#0E7C7B] text-white shadow-[0_8px_18px_-12px_rgba(14,124,123,0.9)]'
                  : 'text-[#43506A]'
              }`}
              style={
                active
                  ? undefined
                  : {
                      backgroundColor: 'rgba(255,255,255,0.3)',
                      backdropFilter: 'blur(20px) saturate(1.5)',
                      WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
                      boxShadow: '0 6px 16px -14px rgba(30,42,74,0.5)',
                    }
              }
            >
              {ChipIcon && <ChipIcon size={key === 'restoran' ? 15 : 16} strokeWidth={2} className="shrink-0" />}
              {label}
            </button>
          )
        })}
      </div>

      <div key={activeCategory} className="page-enter">
      {sections.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <span className="glass glass--card flex h-16 w-16 items-center justify-center text-teal-700">
            <Ticket size={26} />
          </span>
          <p className="mt-4 text-[14px] font-semibold text-slate-700">
            {reservations.length === 0 ? 'No reservations yet' : 'No reservations found'}
          </p>
          <p className="mt-1 max-w-[15rem] text-[12px] leading-relaxed text-slate-500">
            {reservations.length === 0
              ? 'Use the + in the top right to add a hotel, flight, event ticket, or restaurant reservation.'
              : 'Try changing your search.'}
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {sections.map((section) => {
            const SectionIcon = section.icon
            const open = !collapsed[section.key]
            return (
              <section key={section.key}>
                <button
                  type="button"
                  onClick={() => toggleSection(section.key)}
                  aria-expanded={open}
                  className="app-press flex w-full items-center gap-2 rounded-xl px-1 py-1.5 text-left"
                >
                  <SectionIcon size={17} strokeWidth={2.1} className={section.iconClass} />
                  <span className="min-w-0 flex-1 truncate text-[13.5px] font-bold text-[#1E2A4A]">
                    {section.label}
                  </span>
                  <span className="shrink-0 text-[11.5px] font-medium text-slate-700">
                    {section.items.length} items
                  </span>
                  {open ? (
                    <ChevronUp size={16} className="shrink-0 text-slate-400" />
                  ) : (
                    <ChevronDown size={16} className="shrink-0 text-slate-400" />
                  )}
                </button>

                <div
                  className="overflow-hidden"
                  style={{
                    display: 'grid',
                    gridTemplateRows: open ? '1fr' : '0fr',
                    transition: 'grid-template-rows 200ms ease',
                  }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="mt-2 space-y-2.5 pb-1">
                      {section.items.map((reservation) => {
                        const KindIcon = KIND_ICON[reservation.kind] ?? BedDouble
                        const { title, lines, action } = cardContent(reservation)
                        const ActionIcon = action.icon

                        return (
                          <article
                            key={reservation.id}
                            className="reservation-card overflow-hidden rounded-2xl p-2.5"
                          >
                            <div className="relative z-10 flex items-center gap-3">
                              <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500">
                                <KindIcon size={26} strokeWidth={1.8} />
                              </div>

                              <div className="min-w-0 flex-1">
                                <h3 className="truncate text-[14px] font-semibold text-slate-800">
                                  {title}
                                </h3>
                                <div className="mt-1 flex flex-col gap-1">
                                  {lines.map((line, index) => {
                                    const LineIcon = line.icon
                                    return (
                                      <span
                                        key={`${line.text}-${index}`}
                                        className="flex min-w-0 items-center gap-1 text-[11.5px] font-medium leading-snug text-slate-500"
                                      >
                                        {LineIcon && (
                                          <LineIcon size={12} className="shrink-0 text-slate-400" />
                                        )}
                                        <span className="min-w-0 truncate">{line.text}</span>
                                      </span>
                                    )
                                  })}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  if (action.label === 'Details') setDetail(reservation)
                                }}
                                className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-semibold text-[#111827]"
                                style={glassActionStyle}
                              >
                                <ActionIcon size={13} strokeWidth={2.1} className="shrink-0" />
                                {action.label}
                              </button>
                            </div>
                          </article>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </section>
            )
          })}
        </div>
      )}
      </div>

      {detail && (
        <SheetShell
          title="Reservation details"
          description={detail.title}
          onClose={() => setDetail(null)}
        >
          <div className="space-y-2">
            {detailLines(detail).map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/70 bg-white/70 px-3 py-2.5"
              >
                <span className="text-[11.5px] font-medium text-slate-500">{row.label}</span>
                <span className="min-w-0 truncate text-[12.5px] font-semibold text-slate-800">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </SheetShell>
      )}

      {formOpen && <ReservationAddSheet onClose={() => setFormOpen(false)} />}
    </div>
  )
}
