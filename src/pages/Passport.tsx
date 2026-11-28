import { useEffect, useState } from 'react'
import { Footprints, Lock, MapPin, Sparkles, Ticket } from 'lucide-react'
import CardGallery from '../components/CardGallery'
import CashbackMeter from '../components/CashbackMeter'
import WalletCard from '../components/WalletCard'
import { useAppStore } from '../store/useAppStore'
import { formatKm } from '../utils/format'

type PassportTab = 'pasaport' | 'cuzdan' | 'rozetler'

const TABS: { key: PassportTab; label: string }[] = [
  { key: 'pasaport', label: 'Passport' },
  { key: 'cuzdan', label: 'Wallet' },
  { key: 'rozetler', label: 'Badges' },
]

const ROTATIONS = [-8, 6, -4, 9, -6, 4]

function PassportSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-64 rounded-2xl bg-slate-200" />
      <div className="flex items-center justify-between">
        <div className="h-4 w-28 rounded bg-slate-200" />
        <div className="h-5 w-16 rounded-full bg-slate-100" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-44 rounded-2xl bg-slate-200" />
        ))}
      </div>
    </div>
  )
}

function StampBooklet() {
  const totalKm = useAppStore((s) => s.totalKm)
  const visitedPlaces = useAppStore((s) => s.visitedPlaces)
  const cards = useAppStore((s) => s.cards)
  const user = useAppStore((s) => s.user)

  const slots = Math.max(6, Math.min(cards.length, 12))

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0b3b3a] via-teal-900 to-slate-950 p-4 text-white shadow-lg">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_5%,rgba(20,184,166,0.28),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-2 rounded-xl border border-amber-200/30" />
      <div className="pointer-events-none absolute inset-3 rounded-lg border border-amber-200/10" />

      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <p className="brand-wordmark text-[10px] uppercase text-amber-200/90">
              Solaroam
            </p>
            <p className="mt-1 font-serif text-xl font-bold text-white">{user.name}</p>
            <p className="text-[10px] text-teal-200/80">Istanbul, Turkey · Demo Passport</p>
          </div>
          <span className="rounded-lg border border-amber-200/40 px-2 py-1 text-[9px] font-semibold tracking-wide text-amber-200/90">
            NO. GP-390
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-white/10 px-2 py-2 text-center backdrop-blur">
            <Footprints size={13} className="mx-auto text-teal-300" />
            <p className="mt-1 text-sm font-bold">{formatKm(totalKm)}</p>
            <p className="text-[8px] uppercase tracking-wide text-white/55">Total km</p>
          </div>
          <div className="rounded-xl bg-white/10 px-2 py-2 text-center backdrop-blur">
            <MapPin size={13} className="mx-auto text-teal-300" />
            <p className="mt-1 text-sm font-bold">{visitedPlaces.length}</p>
            <p className="text-[8px] uppercase tracking-wide text-white/55">Visits</p>
          </div>
          <div className="rounded-xl bg-white/10 px-2 py-2 text-center backdrop-blur">
            <Ticket size={13} className="mx-auto text-amber-300" />
            <p className="mt-1 text-sm font-bold">{cards.length}</p>
            <p className="text-[8px] uppercase tracking-wide text-white/55">Memory Card</p>
          </div>
        </div>

        <div className="mt-4 border-t border-dashed border-amber-200/25 pt-3">
          <div className="flex items-center justify-between">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-amber-200/70">
              Stamps
            </p>
            <p className="text-[9px] text-white/45">{cards.length} / {slots} stamps</p>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {Array.from({ length: slots }).map((_, index) => {
              const card = cards[index]
              if (!card) {
                return (
                  <div
                    key={`empty-${index}`}
                    className="flex aspect-square items-center justify-center rounded-full border border-dashed border-white/20 text-[8px] font-medium text-white/30"
                  >
                    empty
                  </div>
                )
              }
              return (
                <div
                  key={card.id}
                  className="flex aspect-square flex-col items-center justify-center rounded-full border-2 border-amber-300/60 bg-teal-900/70 px-1 text-center shadow-inner"
                  style={{ transform: `rotate(${ROTATIONS[index % ROTATIONS.length]}deg)` }}
                >
                  <span className="text-[7px] font-bold uppercase tracking-wider text-amber-300/90">
                    {card.city}
                  </span>
                  <span className="mt-0.5 line-clamp-2 text-[8px] font-bold leading-tight text-white">
                    {card.placeName.split(' ').slice(0, 2).join(' ')}
                  </span>
                  <span className="mt-0.5 text-[6px] text-teal-200/70">
                    {new Date(card.collectedAt).toLocaleDateString('en-US', {
                      day: '2-digit',
                      month: 'short',
                    })}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function BadgeGrid() {
  const totalKm = useAppStore((s) => s.totalKm)
  const visitedPlaces = useAppStore((s) => s.visitedPlaces)
  const cards = useAppStore((s) => s.cards)
  const languageXp = useAppStore((s) => s.languageXp)
  const languageLevel = useAppStore((s) => s.languageLevel)
  const transactions = useAppStore((s) => s.transactions)
  const storeBadges = useAppStore((s) => s.badges)

  const defs = [
    { id: 'ilk-damga', name: 'First Stamp', icon: '🛂', desc: 'Your first Memory Card', unlocked: cards.length > 0 },
    { id: 'kasif', name: 'Explorer', icon: '🧭', desc: 'Visit 3 different places', unlocked: visitedPlaces.length >= 3 },
    { id: 'yuruyuscu', name: 'Walker', icon: '👟', desc: 'Walk 10 km', unlocked: totalKm >= 10 },
    { id: 'koleksiyoncu', name: 'Collector', icon: '🃏', desc: 'Collect 5 Memory Cards', unlocked: cards.length >= 5 },
    {
      id: 'dil-yolcusu',
      name: 'Language Traveler',
      icon: '🗣️',
      desc: 'Practice a language',
      unlocked: languageXp > 0 || languageLevel !== null,
    },
    {
      id: 'cashback-avcisi',
      name: 'Cashback Hunter',
      icon: '💸',
      desc: 'Pay with Solana',
      unlocked: transactions.some((tx) => tx.type === 'payment'),
    },
  ]

  const extra = storeBadges.filter((badge) => !defs.some((def) => def.id === badge.id))

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        {defs.map((badge) => (
          <div
            key={badge.id}
            className={`rounded-2xl border p-4 text-center transition-colors ${
              badge.unlocked
                ? 'border-amber-200 bg-gradient-to-br from-amber-50 to-white shadow-sm'
                : 'border-slate-200 bg-slate-100'
            }`}
          >
            <span
              className={`relative mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl ${
                badge.unlocked ? 'bg-amber-100' : 'bg-slate-200 grayscale'
              }`}
            >
              {badge.icon}
              {!badge.unlocked && (
                <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-500 text-white">
                  <Lock size={10} />
                </span>
              )}
            </span>
            <p className={`mt-2 text-sm font-bold ${badge.unlocked ? 'text-slate-800' : 'text-slate-400'}`}>
              {badge.name}
            </p>
            <p className={`mt-0.5 text-[10px] ${badge.unlocked ? 'text-slate-500' : 'text-slate-400'}`}>
              {badge.desc}
            </p>
          </div>
        ))}
        {extra.map((badge) => (
          <div
            key={badge.id}
            className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-white p-4 text-center shadow-sm"
          >
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-2xl">
              {badge.icon}
            </span>
            <p className="mt-2 text-sm font-bold text-slate-800">{badge.name}</p>
            <p className="mt-0.5 text-[10px] text-slate-500">Earned</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Passport() {
  const [tab, setTab] = useState<PassportTab>('pasaport')
  const [loading, setLoading] = useState(true)
  const cards = useAppStore((s) => s.cards)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 450)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <section className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Passport</h1>
        <p className="mt-1 text-sm text-slate-500">Your stamps, wallet, and badges all in one place.</p>
      </div>

      <div className="flex rounded-2xl bg-slate-100 p-1">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 rounded-xl py-2 text-sm font-semibold transition-colors ${
              tab === key ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <PassportSkeleton />
      ) : (
        <>
          {tab === 'pasaport' && (
            <div className="space-y-4">
              <StampBooklet />
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-800">Memory Cards</p>
                  <span className="flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-600">
                    <Sparkles size={11} />
                    {cards.length} cards
                  </span>
                </div>
                <CardGallery />
              </div>
            </div>
          )}

          {tab === 'cuzdan' && (
            <div className="space-y-4">
              <WalletCard />
              <CashbackMeter />
            </div>
          )}

          {tab === 'rozetler' && <BadgeGrid />}
        </>
      )}
    </section>
  )
}
