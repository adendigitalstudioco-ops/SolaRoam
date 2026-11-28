import { useMemo, useState } from 'react'
import {
  Camera,
  ChevronDown,
  ChevronLeft,
  Info,
  MapPin,
  Pencil,
  Route as RouteIcon,
  Star,
  X,
} from 'lucide-react'
import Portal from '../Portal'
import RouteDetail from './RouteDetail'
import type {
  ExperienceCity,
  ExperienceCountry,
  ExperiencePhoto,
  ExperiencePlace,
  ExperienceRoute,
  ExperienceRoutePoint,
} from '../../data/experiences'
import { getCityExperiences } from '../../data/experiences'
import { useAppStore } from '../../store/useAppStore'

type ExperienceTab = 'mekan' | 'rota' | 'foto'

const STAR_INDEX = [0, 1, 2, 3, 4]

const PHOTO_TONES = [
  'linear-gradient(135deg,#0e7c86,#0f766e 55%,#134e4a)',
  'linear-gradient(135deg,#f59e0b,#d97706 60%,#92400e)',
  'linear-gradient(135deg,#fb7185,#e11d48 60%,#881337)',
  'linear-gradient(135deg,#818cf8,#6366f1 60%,#3730a3)',
  'linear-gradient(135deg,#38bdf8,#0284c7 60%,#0c4a6e)',
  'linear-gradient(135deg,#34d399,#059669 60%,#064e3b)',
  'linear-gradient(135deg,#c084fc,#9333ea 60%,#581c87)',
  'linear-gradient(135deg,#facc15,#ca8a04 60%,#713f12)',
]

const TAB_META: { id: ExperienceTab; label: string; icon: typeof MapPin }[] = [
  { id: 'mekan', label: 'Places', icon: MapPin },
  { id: 'rota', label: 'Routes', icon: RouteIcon },
  { id: 'foto', label: 'Photos', icon: Camera },
]

function tone(index: number) {
  return PHOTO_TONES[index % PHOTO_TONES.length]
}

function Stars({ value, size = 13 }: { value: number; size?: number }) {
  const rounded = Math.max(0, Math.min(5, Math.round(value)))
  return (
    <span
      className="relative inline-flex shrink-0 gap-[1px]"
      style={{ height: size }}
      aria-label={`${rounded} / 5`}
    >
      {STAR_INDEX.map((index) => (
        <Star
          key={index}
          size={size}
          strokeWidth={1.6}
          fill={index < rounded ? 'currentColor' : 'none'}
          className={`shrink-0 ${index < rounded ? 'text-amber-400' : 'text-slate-300'}`}
        />
      ))}
    </span>
  )
}

function StarsInput({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="flex items-center gap-0.5">
      {STAR_INDEX.map((index) => {
        const filled = index < Math.round(value)
        return (
          <button
            key={index}
            type="button"
            aria-label={`${index + 1} stars`}
            aria-pressed={filled}
            onClick={() => onChange(index + 1)}
            className="app-press p-0.5 text-amber-400"
          >
            <Star size={19} fill={filled ? 'currentColor' : 'none'} strokeWidth={1.7} />
          </button>
        )
      })}
    </div>
  )
}

function RoutePreview({ path }: { path: ExperienceRoutePoint[] }) {
  if (path.length < 2) return null
  const lats = path.map((point) => point.lat)
  const lngs = path.map((point) => point.lng)
  const minLat = Math.min(...lats)
  const maxLat = Math.max(...lats)
  const minLng = Math.min(...lngs)
  const maxLng = Math.max(...lngs)
  const spanLat = maxLat - minLat || 1
  const spanLng = maxLng - minLng || 1

  const points = path.map((point) => {
    const x = 8 + ((point.lng - minLng) / spanLng) * 84
    const y = 8 + (1 - (point.lat - minLat) / spanLat) * 84
    return [x, y] as const
  })

  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <g stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="2 3" opacity="0.7">
        <line x1="25" y1="0" x2="25" y2="100" />
        <line x1="50" y1="0" x2="50" y2="100" />
        <line x1="75" y1="0" x2="75" y2="100" />
        <line x1="0" y1="25" x2="100" y2="25" />
        <line x1="0" y1="50" x2="100" y2="50" />
        <line x1="0" y1="75" x2="100" y2="75" />
      </g>
      <polyline
        points={points.map(([x, y]) => `${x},${y}`).join(' ')}
        fill="none"
        stroke="#0e7c86"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.map(([x, y], index) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={index === 0 || index === points.length - 1 ? 4.2 : 2.4}
          fill={index === points.length - 1 ? '#e8a33d' : '#0e7c86'}
          stroke="#ffffff"
          strokeWidth="1.6"
        />
      ))}
    </svg>
  )
}

function PlaceCard({
  place,
  open,
  editing,
  draftNote,
  draftRating,
  onToggle,
  onStartEdit,
  onCancelEdit,
  onChangeNote,
  onChangeRating,
  onSave,
}: {
  place: ExperiencePlace
  open: boolean
  editing: boolean
  draftNote: string
  draftRating: number
  onToggle: () => void
  onStartEdit: () => void
  onCancelEdit: () => void
  onChangeNote: (value: string) => void
  onChangeRating: (value: number) => void
  onSave: () => void
}) {
  return (
    <article className="glass glass--card overflow-hidden">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center gap-2 px-3.5 py-3 text-left"
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13.5px] font-semibold text-slate-800">
            {place.name}
          </span>
          <span className="mt-1 flex items-center gap-1 text-[10.5px] font-medium text-slate-500">
            <MapPin size={10} className="shrink-0" />
            <span className="truncate">{place.district}</span>
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5">
          <Stars value={place.rating} />
          <span className="text-[11.5px] font-bold text-amber-600">
            {Math.round(place.rating)}
          </span>
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-slate-400 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/60 px-3.5 pb-3.5 pt-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                 Experience note
              </p>
              {!editing && (
                <button
                  type="button"
                  onClick={onStartEdit}
                  className="flex items-center gap-1 rounded-full bg-white/70 px-2.5 py-1 text-[10.5px] font-semibold text-teal-700"
                >
                  <Pencil size={12} />
                  Edit
                </button>
              )}
            </div>

            {editing ? (
              <div className="mt-2">
                <textarea
                  value={draftNote}
                  onChange={(event) => onChangeNote(event.target.value)}
                  rows={3}
                  className="w-full resize-none rounded-xl border border-white/80 bg-white/80 px-3 py-2 text-[12.5px] leading-relaxed text-slate-700 outline-none focus:border-teal-500/50"
                />
                <div className="mt-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <StarsInput value={draftRating} onChange={onChangeRating} />
                    <span className="text-[11px] font-semibold text-slate-500">
                      {Math.round(draftRating)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={onCancelEdit}
                      className="rounded-full border border-white/70 bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-slate-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={onSave}
                      className="rounded-full bg-teal-600 px-3.5 py-1.5 text-[11px] font-semibold text-white"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600">{place.note}</p>
                <div className="mt-2.5 flex gap-2">
                  {place.photos.slice(0, 3).map((photoTone, index) => (
                    <span
                      key={`${place.id}-photo-${index}`}
                      className="relative h-16 w-16 overflow-hidden rounded-xl border border-white/70"
                      style={{ backgroundImage: tone(photoTone) }}
                    >
                      <Camera
                        size={16}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/55"
                      />
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function PhotoInfoPopup({
  photo,
  onClose,
}: {
  photo: ExperiencePhoto
  onClose: () => void
}) {
  return (
    <Portal>
      <div
        className="absolute inset-0 z-[140] flex items-center justify-center bg-slate-900/35 px-7 backdrop-blur-sm"
        onClick={onClose}
        role="presentation"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo of ${photo.placeName}`}
          onClick={(event) => event.stopPropagation()}
          className="relative w-full max-w-[18rem] overflow-hidden rounded-[24px] border border-white/75 bg-white/90 p-4 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.6)] backdrop-blur-2xl"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-slate-500"
          >
            <X size={16} />
          </button>

          <div
            className="relative mt-1 aspect-[16/10] overflow-hidden rounded-2xl border border-white/60"
            style={{ backgroundImage: tone(photo.tone) }}
          >
            <Camera
              size={30}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/50"
            />
          </div>

          <h3 className="mt-3 pr-8 text-[15.5px] font-bold leading-tight text-slate-800">
            {photo.placeName}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-[11.5px] font-medium text-slate-500">
            <MapPin size={12} className="shrink-0" />
            {photo.district}
          </p>
          <div className="mt-3 flex items-center justify-between rounded-2xl bg-teal-50/80 px-3 py-2 text-[11.5px] font-semibold text-teal-800">
            <span>{photo.date}</span>
            <span>{photo.time}</span>
          </div>
        </div>
      </div>
    </Portal>
  )
}

export default function CityExperiences({
  city,
  country,
  onBack,
}: {
  city: ExperienceCity
  country: ExperienceCountry | null
  onBack: () => void
}) {
  const experienceEdits = useAppStore((s) => s.experienceEdits)
  const updateExperience = useAppStore((s) => s.updateExperience)

  const data = useMemo(() => getCityExperiences(city.id), [city.id])

  const places = useMemo(
    () =>
      data
        ? data.places.map((place) => {
            const edit = experienceEdits[place.id]
            return {
              ...place,
              note: edit?.note ?? place.note,
              rating: edit?.rating ?? place.rating,
            }
          })
        : [],
    [data, experienceEdits],
  )

  const [activeTab, setActiveTab] = useState<ExperienceTab>('mekan')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draftNote, setDraftNote] = useState('')
  const [draftRating, setDraftRating] = useState(5)
  const [selectedRoute, setSelectedRoute] = useState<ExperienceRoute | null>(null)
  const [infoPhoto, setInfoPhoto] = useState<ExperiencePhoto | null>(null)

  const startEdit = (place: ExperiencePlace) => {
    setEditingId(place.id)
    setDraftNote(place.note)
    setDraftRating(Math.round(place.rating))
  }

  const saveEdit = (placeId: string) => {
    updateExperience(placeId, { note: draftNote.trim(), rating: draftRating })
    setEditingId(null)
  }

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          className="glass glass--pill app-press flex h-9 w-9 shrink-0 items-center justify-center text-[#0a5e66]"
        >
          <ChevronLeft size={19} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-teal-700">
            {country?.name ?? 'Experiences'}
          </p>
          <h2 className="truncate text-[16px] font-bold tracking-tight text-slate-800">
            {city.name}
          </h2>
        </div>
        {data && <span className="app-chip shrink-0">{data.places.length} places</span>}
      </div>

      {!data ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="glass glass--card flex h-16 w-16 items-center justify-center text-teal-700">
            <Camera size={26} />
          </span>
          <p className="mt-4 text-[14px] font-semibold text-slate-700">
            No experiences in this city yet
          </p>
          <p className="mt-1 max-w-[16rem] text-[12px] leading-relaxed text-slate-500">
            Places, routes and photos you collect on your {city.name} trips will build up here.
          </p>
        </div>
      ) : (
        <div className="pb-8">
          {activeTab === 'mekan' && (
            <div className="space-y-2.5">
              {places.map((place) => {
                const open = expandedId === place.id
                return (
                  <PlaceCard
                    key={place.id}
                    place={place}
                    open={open}
                    editing={editingId === place.id}
                    draftNote={draftNote}
                    draftRating={draftRating}
                    onToggle={() => {
                      setExpandedId(open ? null : place.id)
                      setEditingId(null)
                    }}
                    onStartEdit={() => startEdit(place)}
                    onCancelEdit={() => setEditingId(null)}
                    onChangeNote={setDraftNote}
                    onChangeRating={setDraftRating}
                    onSave={() => saveEdit(place.id)}
                  />
                )
              })}
            </div>
          )}

          {activeTab === 'rota' && (
            <div className="grid grid-cols-2 gap-2.5">
              {data.routes.map((route) => (
                <article key={route.id} className="glass glass--card overflow-hidden">
                  <div className="relative aspect-[4/3] border-b border-white/50 bg-gradient-to-br from-white/80 to-slate-100/50 p-2">
                    <RoutePreview path={route.path} />
                  </div>
                  <div className="flex items-center justify-between gap-1 px-2.5 py-2">
                    <div className="min-w-0">
                      <p className="truncate text-[10.5px] font-semibold text-slate-700">
                        {route.date}
                      </p>
                      <p className="truncate text-[9.5px] font-medium text-slate-400">
                        {route.distanceKm.toLocaleString('en-US', {
                          minimumFractionDigits: 1,
                          maximumFractionDigits: 1,
                        })}{' '}
                        km
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`${route.title} details`}
                      onClick={() => setSelectedRoute(route)}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/80 text-teal-700"
                    >
                      <Info size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'foto' && (
            <div className="grid grid-cols-2 gap-2.5">
              {data.photos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  aria-label={`${photo.placeName} photo details`}
                  onClick={() => setInfoPhoto(photo)}
                  className="app-press relative aspect-square overflow-hidden rounded-[18px] border border-white/60"
                  style={{ backgroundImage: tone(photo.tone) }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_55%)]"
                  />
                  <Camera
                    size={22}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/55"
                  />
                  <span className="absolute bottom-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/50 bg-slate-900/35 text-white backdrop-blur">
                    <Info size={14} />
                  </span>
                </button>
              ))}
            </div>
          )}

          {!selectedRoute && (
            <Portal>
              <div
                className="pointer-events-none absolute inset-x-0 z-40 flex justify-center"
                style={{ bottom: 'calc(var(--bottom-nav-height) + 0.75rem)' }}
              >
                <div className="glass glass--pill pointer-events-auto flex items-center gap-1 p-1">
                  {TAB_META.map(({ id, label, icon: TabIcon }) => {
                    const active = activeTab === id
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveTab(id)}
                        className="app-press relative flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2"
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full border border-white/80 bg-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_16px_-8px_rgba(14,124,134,0.5)]"
                          />
                        )}
                        <span
                          className={`relative z-[1] flex items-center gap-1.5 text-[11.5px] font-semibold ${
                            active ? 'text-[#0a5e66]' : 'text-[#7c8a8b]'
                          }`}
                        >
                          <TabIcon size={15} />
                          {label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </Portal>
          )}
        </div>
      )}

      {selectedRoute && (
        <RouteDetail
          route={selectedRoute}
          places={places}
          onClose={() => setSelectedRoute(null)}
        />
      )}

      {infoPhoto && <PhotoInfoPopup photo={infoPhoto} onClose={() => setInfoPhoto(null)} />}
    </div>
  )
}
