import { CASHBACK_CONFIG } from '../config/cashback'
import { useAppStore } from '../store/useAppStore'
import { cashbackBreakdown, formatRate } from '../utils/cashback'

export default function CashbackMeter({
  boost = 0,
  dark = false,
  compact = false,
}: {
  boost?: number
  dark?: boolean
  compact?: boolean
}) {
  const totalKm = useAppStore((s) => s.totalKm)
  const visitedPlaces = useAppStore((s) => s.visitedPlaces)
  const cards = useAppStore((s) => s.cards)

  const breakdown = cashbackBreakdown(totalKm, visitedPlaces.length, cards.length, boost)
  const progress = Math.min(1, breakdown.rate / CASHBACK_CONFIG.maxRate)

  const radius = 78
  const length = Math.PI * radius
  const arc = `M 20 100 A ${radius} ${radius} 0 0 1 178 100`
  const kmText = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(totalKm)

  return (
    <div
      className={`rounded-2xl border p-4 ${
        dark
          ? 'border-white/10 bg-white/5 text-white'
          : 'border-slate-200 bg-white text-slate-800 shadow-sm'
      }`}
    >
      <p className={`text-xs font-semibold ${dark ? 'text-white/70' : 'text-slate-500'}`}>
        Your cashback tier
      </p>

      <div className={`relative mx-auto ${compact ? 'mt-1 h-[86px] w-[170px]' : 'mt-2 h-[108px] w-[210px]'}`}>
        <svg viewBox="0 0 200 112" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="cashback-gauge" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="70%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <path
            d={arc}
            fill="none"
            stroke={dark ? 'rgba(255,255,255,0.14)' : '#e2e8f0'}
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d={arc}
            fill="none"
            stroke="url(#cashback-gauge)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={length}
            strokeDashoffset={length * (1 - progress)}
            style={{ transition: 'stroke-dashoffset 900ms ease-out' }}
          />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center">
          <p className={`font-bold leading-none ${compact ? 'text-3xl' : 'text-4xl'} ${dark ? 'text-white' : 'text-teal-600'}`}>
            {formatRate(breakdown.rate)}%
          </p>
          <p className={`mt-1 text-[10px] font-medium ${dark ? 'text-white/60' : 'text-slate-400'}`}>
            max {formatRate(CASHBACK_CONFIG.maxRate)}%
          </p>
        </div>
      </div>

      <div
        className={`mt-3 space-y-1 rounded-xl px-3 py-2 text-[11px] leading-relaxed ${
          dark ? 'bg-black/20 text-white/75' : 'bg-slate-50 text-slate-500'
        }`}
      >
        <p className="font-semibold">
          Your Traveler Cashback: {formatRate(breakdown.rate)}%
        </p>
        <p>
          Base {formatRate(breakdown.baseRate)}% + {kmText} km (+
          {formatRate(breakdown.kmBonus)}%) + {visitedPlaces.length} places (+
          {formatRate(breakdown.placeBonus)}%) + {cards.length} cards (+
          {formatRate(breakdown.cardBonus)}%)
          {breakdown.boost > 0 && (
            <>
              {' '}+ {formatRate(breakdown.boost)}% partner venue
            </>
          )}
        </p>
        <p className={dark ? 'text-teal-200/80' : 'text-teal-600'}>
          The more you walk, visit, and collect cards, the higher your rate climbs.
        </p>
      </div>
    </div>
  )
}
