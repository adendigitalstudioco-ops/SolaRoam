import type { CollectedCard } from '../store/useAppStore'
import { buildQrMatrix } from '../utils/exportCard'

function routePath(points: CollectedCard['routePoints']): string {
  if (points.length === 0) return ''
  const lats = points.map((p) => p.lat)
  const lngs = points.map((p) => p.lng)
  const minLat = Math.min(...lats)
  const maxLat = Math.max(...lats)
  const minLng = Math.min(...lngs)
  const maxLng = Math.max(...lngs)
  const latRange = maxLat - minLat || 1
  const lngRange = maxLng - minLng || 1
  return points
    .map((point, index) => {
      const x = 3 + ((point.lng - minLng) / lngRange) * 94
      const y = 37 - ((point.lat - minLat) / latRange) * 34
      return `${index === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`
    })
    .join(' ')
}

const RARITY_STYLES: Record<CollectedCard['rarity'], string> = {
  common: 'bg-slate-200 text-slate-700',
  rare: 'bg-teal-400 text-teal-950',
  legendary: 'bg-amber-400 text-amber-950',
}

function QrCode({ card }: { card: CollectedCard }) {
  const matrix = buildQrMatrix(`${card.photoSeed}${card.id}`)
  return (
    <div className="rounded-md bg-white p-1 shadow-sm">
      <svg viewBox="0 0 21 21" className="h-12 w-12" shapeRendering="crispEdges">
        {matrix.map((row, y) =>
          row.map((value, x) =>
            value ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#0f172a" /> : null,
          ),
        )}
      </svg>
    </div>
  )
}

function BorderPattern({ id, position }: { id: string; position: 'top' | 'bottom' }) {
  return (
    <svg
      className={`absolute inset-x-4 h-3 text-amber-200/45 ${position === 'top' ? 'top-3' : 'bottom-3'}`}
      preserveAspectRatio="none"
      viewBox="0 0 100 8"
    >
      <defs>
        <pattern id={id} width="10" height="8" patternUnits="userSpaceOnUse">
          <path d="M5 0.5 L9 4 L5 7.5 L1 4 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="5" cy="4" r="0.8" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100" height="8" fill={`url(#${id})`} />
    </svg>
  )
}

function CornerTulip({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 32" className={`absolute h-6 w-5 text-amber-200/70 ${className}`}>
      <path
        d="M12 1 C8 6 8 11 12 16 C16 11 16 6 12 1 Z M12 16 L12 27"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M8 24 C6 21 4 22 3 24 C5 26 7 26 8 24 Z" fill="currentColor" opacity="0.5" />
      <path d="M16 24 C18 21 20 22 21 24 C19 26 17 26 16 24 Z" fill="currentColor" opacity="0.5" />
    </svg>
  )
}

export default function MemoryCard({ card }: { card: CollectedCard }) {
  const safeId = card.id.replace(/[^a-zA-Z0-9]/g, '')
  const collected = new Date(card.collectedAt).toLocaleString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
  const path = routePath(card.routePoints)

  return (
    <div className="group relative aspect-[2/3] w-full overflow-hidden rounded-2xl border border-amber-300/40 bg-[#0b3b3a] text-white shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900 via-[#0f2f33] to-slate-950" />
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-teal-400/20 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(20,184,166,0.25),transparent_55%)]" />

      <div className="absolute inset-2 rounded-xl border border-amber-200/40" />
      <div className="absolute inset-3 rounded-lg border border-amber-200/15" />

      <BorderPattern id={`border-top-${safeId}`} position="top" />
      <BorderPattern id={`border-bottom-${safeId}`} position="bottom" />
      <CornerTulip className="left-2.5 top-2.5" />
      <CornerTulip className="right-2.5 top-2.5 rotate-90" />
      <CornerTulip className="bottom-2.5 left-2.5 -rotate-90" />
      <CornerTulip className="bottom-2.5 right-2.5 rotate-180" />

      <div className="absolute inset-x-4 top-6 h-[43%] overflow-hidden rounded-lg border border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-500 to-amber-300" />
        <img
          src={`https://picsum.photos/seed/${card.photoSeed}/600/520`}
          alt={card.placeName}
          className="h-full w-full object-cover opacity-90"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/5 to-slate-950/25" />
        <span className="absolute left-2 top-2 rounded bg-black/35 px-1.5 py-0.5 text-[7px] font-semibold tracking-widest text-white/85 backdrop-blur">
          GEZGIN PASSPORT
        </span>
        <span
          className={`absolute right-2 top-2 rounded px-1.5 py-0.5 text-[7px] font-bold ${RARITY_STYLES[card.rarity]}`}
        >
          {card.rarityLabel} • #{String(card.serial).padStart(4, '0')}/{card.total}
        </span>
      </div>

      <div className="absolute inset-x-5 top-[51%]">
        <p className="text-[8px] font-semibold tracking-[0.3em] text-amber-200/80">MEMORY CARD</p>
        <h3 className="mt-0.5 font-serif text-[22px] font-bold leading-tight text-white drop-shadow">
          {card.placeName}
        </h3>
        <p className="text-[10px] font-medium text-amber-100/85">
          {card.city}, {card.country}
        </p>
      </div>

      <div className="absolute inset-x-5 top-[65%] h-[13%]">
        <svg viewBox="0 0 100 40" className="h-full w-full overflow-visible">
          <path d={path} fill="none" stroke="#2dd4bf" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          {card.routePoints.length > 0 && (
            <>
              <circle
                cx={3 + ((card.routePoints[0].lng - Math.min(...card.routePoints.map((p) => p.lng))) /
                  (Math.max(...card.routePoints.map((p) => p.lng)) -
                    Math.min(...card.routePoints.map((p) => p.lng)) || 1)) * 94}
                cy={37 - ((card.routePoints[0].lat - Math.min(...card.routePoints.map((p) => p.lat))) /
                  (Math.max(...card.routePoints.map((p) => p.lat)) -
                    Math.min(...card.routePoints.map((p) => p.lat)) || 1)) * 34}
                r="1.6"
                fill="#fbbf24"
              />
              <circle
                cx={3 + ((card.routePoints[card.routePoints.length - 1].lng -
                  Math.min(...card.routePoints.map((p) => p.lng))) /
                  (Math.max(...card.routePoints.map((p) => p.lng)) -
                    Math.min(...card.routePoints.map((p) => p.lng)) || 1)) * 94}
                cy={37 - ((card.routePoints[card.routePoints.length - 1].lat -
                  Math.min(...card.routePoints.map((p) => p.lat))) /
                  (Math.max(...card.routePoints.map((p) => p.lat)) -
                    Math.min(...card.routePoints.map((p) => p.lat)) || 1)) * 34}
                r="1.6"
                fill="#ffffff"
              />
            </>
          )}
        </svg>
      </div>

      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[8px] font-medium text-amber-100/85">{collected}</p>
          <p className="mt-0.5 text-[7px] text-slate-300/85">
            {card.lat.toFixed(4)}, {card.lng.toFixed(4)}
          </p>
          <p className="mt-1 text-[6px] font-semibold tracking-[0.18em] text-teal-300/90">
            VERIFIED WITH SOLANA
          </p>
        </div>
        <QrCode card={card} />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-fuchsia-300/10" />
      <div className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent blur-md transition-transform duration-700 group-hover:translate-x-[520%]" />
    </div>
  )
}
