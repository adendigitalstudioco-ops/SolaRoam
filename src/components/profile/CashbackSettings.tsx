import { useMemo, useState } from 'react'
import { Search, Sparkles } from 'lucide-react'
import { normalizeTr } from '../../utils/text'
import SettingsSubPage from './SettingsSubPage'

const LEVELS = [
  { name: 'Beginner', rate: '0.5' },
  { name: 'Traveler', rate: '1' },
  { name: 'Explorer', rate: '2' },
] as const

const HISTORY = [
  {
    id: 1,
    merchant: 'Karakoy Bakery Coffee',
    date: 'Nov 26, 2026',
    amount: '0.008',
    initials: 'KF',
    tone: 'from-amber-100 to-amber-200 text-amber-800',
  },
  {
    id: 2,
    merchant: 'Bosphorus Coffee',
    date: 'Nov 24, 2026',
    amount: '0.006',
    initials: 'BK',
    tone: 'from-sky-100 to-sky-200 text-sky-800',
  },
  {
    id: 3,
    merchant: 'Galata Tower',
    date: 'Nov 21, 2026',
    amount: '0.012',
    initials: 'GK',
    tone: 'from-violet-100 to-violet-200 text-violet-800',
  },
  {
    id: 4,
    merchant: 'Spice Bazaar',
    date: 'Nov 18, 2026',
    amount: '0.009',
    initials: 'SB',
    tone: 'from-rose-100 to-rose-200 text-rose-800',
  },
  {
    id: 5,
    merchant: 'Kadikoy Boutique',
    date: 'Nov 15, 2026',
    amount: '0.007',
    initials: 'KB',
    tone: 'from-emerald-100 to-emerald-200 text-emerald-800',
  },
]

const CAMPAIGNS = [
  {
    id: 1,
    title: 'Coffee Delight',
    description: '10% cashback on your second coffee at partner cafés.',
    ends: 'Dec 31, 2026',
  },
  {
    id: 2,
    title: 'Istanbul Discovery',
    description: '15% cashback at museums and historic sites.',
    ends: 'Jan 15, 2027',
  },
  {
    id: 3,
    title: 'Weekend Market',
    description: '8% cashback on 50 TL+ at local businesses.',
    ends: 'Feb 28, 2027',
  },
]

const PARTNERS = [
  {
    id: 1,
    name: 'Karakoy Bakery Coffee',
    rate: '3',
    initials: 'KF',
    tone: 'from-amber-100 to-amber-200 text-amber-800',
  },
  {
    id: 2,
    name: 'Bosphorus Coffee',
    rate: '2',
    initials: 'BK',
    tone: 'from-sky-100 to-sky-200 text-sky-800',
  },
  {
    id: 3,
    name: 'Galata Tower',
    rate: '4',
    initials: 'GK',
    tone: 'from-violet-100 to-violet-200 text-violet-800',
  },
  {
    id: 4,
    name: 'Spice Bazaar',
    rate: '2.5',
    initials: 'SB',
    tone: 'from-rose-100 to-rose-200 text-rose-800',
  },
  {
    id: 5,
    name: 'Kadikoy Boutique',
    rate: '5',
    initials: 'KB',
    tone: 'from-emerald-100 to-emerald-200 text-emerald-800',
  },
  {
    id: 6,
    name: 'Sultanahmet Meatballs',
    rate: '3.5',
    initials: 'SK',
    tone: 'from-orange-100 to-orange-200 text-orange-800',
  },
]

const STREAK_DAYS = 23
const STREAK_TOTAL = 30

export default function CashbackSettings({ onBack }: { onBack: () => void }) {
  const [query, setQuery] = useState('')

  const filteredPartners = useMemo(() => {
    const needle = normalizeTr(query.trim())
    if (!needle) return PARTNERS
    return PARTNERS.filter((partner) => normalizeTr(partner.name).includes(needle))
  }, [query])

  return (
    <SettingsSubPage title="Cashback" onBack={onBack}>
      <div className="glass glass--card mt-1 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A96A8]">
              Total earned
            </p>
            <p className="mt-1 text-[28px] font-extrabold leading-none tracking-[-0.03em] text-[#1E2A4A]">
              0.184 <span className="text-[13px] font-bold text-[#8A96A8]">SOL</span>
            </p>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-white/70 bg-gradient-to-br from-teal-500/20 to-emerald-400/10 text-teal-700">
            <Sparkles size={18} strokeWidth={1.9} />
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-[#1E2A4A]/[0.06] pt-3">
          <span className="text-[11px] font-medium text-[#8A96A8]">This month</span>
          <span className="text-[14px] font-bold tabular-nums text-[#1E2A4A]">0.042 SOL</span>
        </div>
      </div>

      <div className="glass glass--card mt-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A96A8]">
              Current level
            </p>
            <div className="mt-1 flex items-center gap-2">
              <p className="text-[18px] font-bold tracking-[-0.02em] text-[#1E2A4A]">Traveler</p>
              <span className="rounded-full border border-emerald-500/25 bg-emerald-500/12 px-2 py-0.5 text-[9px] font-bold text-emerald-700">
                Active
              </span>
            </div>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A96A8]">
              Rate
            </p>
            <p className="mt-0.5 text-[22px] font-extrabold leading-none tracking-[-0.02em] text-teal-700">
              1%
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          {LEVELS.map((level) => {
            const active = level.name === 'Traveler'
            return (
              <span
                key={level.name}
                className={`rounded-full border px-2 py-1 text-[10px] font-semibold ${
                  active
                    ? 'border-teal-600/40 bg-teal-600/12 text-teal-700'
                    : 'border-white/70 bg-white/40 text-[#8A96A8]'
                }`}
              >
                {level.name} {level.rate}%
              </span>
            )
          })}
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px] font-medium text-[#8A96A8]">
          <span>{STREAK_DAYS}-day streak</span>
          <span>{STREAK_TOTAL} days</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#0E7C86]/10 shadow-[inset_0_1px_2px_rgba(15,23,42,0.08)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0E7C86] via-[#14B87A] to-[#8EE7B7]"
            style={{ width: `${(STREAK_DAYS / STREAK_TOTAL) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-[10.5px] font-medium leading-relaxed text-[#8A96A8]">
          Keep your streak 7 more days for the next level: 2%
        </p>
      </div>

      <div className="glass glass--card mt-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] font-bold tracking-[-0.01em] text-[#1E2A4A]">Monthly Limit</p>
          <p className="text-[11px] font-semibold tabular-nums text-[#8A96A8]">
            0.042 / 0.10 SOL
          </p>
        </div>
        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-[#1E2A4A]/[0.08] shadow-[inset_0_1px_2px_rgba(15,23,42,0.08)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 to-[#E8A33D]"
            style={{ width: '42%' }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[10px] font-medium text-[#8A96A8]">
          <span>Used 0.042 SOL</span>
          <span>Remaining 0.058 SOL</span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between px-1">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A96A8]">
          Cashback History
        </h2>
        <button type="button" className="text-[11px] font-semibold text-teal-700">
          View All
        </button>
      </div>

      <div className="glass glass--card mt-2 overflow-hidden">
        {HISTORY.map((item, index) => (
          <div
            key={item.id}
            className={`flex items-center gap-3 px-4 py-3 ${
              index > 0 ? 'border-t border-[#1E2A4A]/[0.06]' : ''
            }`}
          >
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/70 bg-gradient-to-br text-[11px] font-bold ${item.tone}`}
            >
              {item.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold tracking-[-0.01em] text-[#1E2A4A]">
                {item.merchant}
              </p>
              <p className="mt-0.5 text-[10px] font-medium text-[#8A96A8]">{item.date}</p>
            </div>
            <span className="shrink-0 text-[12px] font-bold tabular-nums text-emerald-700">
              +{item.amount} SOL
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 px-1">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A96A8]">
          Active Campaigns & Coupons
        </h2>
      </div>

      <div className="mt-2 space-y-2.5">
        {CAMPAIGNS.map((campaign) => (
          <div key={campaign.id} className="glass glass--card p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-amber-500/30 bg-amber-500/14 px-2 py-0.5 text-[9px] font-bold text-amber-700">
                Campaign
              </span>
              <span className="text-[10px] font-medium text-[#8A96A8]">
                Ends {campaign.ends}
              </span>
            </div>
            <p className="mt-2 text-[13px] font-bold tracking-[-0.01em] text-[#1E2A4A]">
              {campaign.title}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#8A96A8]">
              {campaign.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between px-1">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A96A8]">
          Partner Merchants
        </h2>
        <span className="text-[10px] font-medium text-[#8A96A8]">
          {filteredPartners.length} merchants
        </span>
      </div>

      <div className="glass glass--pill mt-2 flex items-center gap-2 px-3.5 py-2.5">
        <Search size={15} strokeWidth={2} className="shrink-0 text-[#8A96A8]" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search merchants"
          aria-label="Search partner merchants"
          className="min-w-0 flex-1 bg-transparent text-[12px] font-medium text-[#1E2A4A] outline-none placeholder:text-[#A3ACAC]"
        />
      </div>

      <div className="glass glass--card mt-2 overflow-hidden">
        {filteredPartners.length > 0 ? (
          filteredPartners.map((partner, index) => (
            <div
              key={partner.id}
              className={`flex items-center gap-3 px-4 py-3 ${
                index > 0 ? 'border-t border-[#1E2A4A]/[0.06]' : ''
              }`}
            >
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/70 bg-gradient-to-br text-[11px] font-bold ${partner.tone}`}
              >
                {partner.initials}
              </span>
              <p className="min-w-0 flex-1 truncate text-[13px] font-semibold tracking-[-0.01em] text-[#1E2A4A]">
                {partner.name}
              </p>
              <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald-500/25 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                {partner.rate}% cashback
              </span>
            </div>
          ))
        ) : (
          <p className="px-4 py-6 text-center text-[11px] font-medium text-[#8A96A8]">
            No results found.
          </p>
        )}
      </div>
    </SettingsSubPage>
  )
}
