import { useEffect, useMemo, useState } from 'react'
import {
  BadgeCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  Coins,
  Flame,
  Gift,
  Lock,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react'
import StakeConfirmSheet from './StakeConfirmSheet'
import { CHARITIES } from '../config/charities'
import { RATES } from '../config/rates'
import { STAKING_CONFIG } from '../config/staking'
import type { LanguageTheme } from '../config/themes'
import { ROADMAP_NODES } from '../mock/language'
import { computeStakeBreakdown, useAppStore, type Stake } from '../store/useAppStore'
import { formatCurrency, formatSOL } from '../utils/format'

const GOALS: { id: string; title: string; nodes: string[] }[] = [
  {
    id: 'roadmap-restoran-ulasim',
    title: "Complete the 'Restaurant' and 'Transport' nodes on the roadmap",
    nodes: ['restoran', 'ulasim'],
  },
  {
    id: 'roadmap-tumu',
    title: 'Complete all 6 nodes on the roadmap',
    nodes: ROADMAP_NODES.map((node) => node.id),
  },
  { id: 'level-b1', title: 'Reach B1 level', nodes: [] },
]

const QUICK_AMOUNTS = [0.5, 1, 2]

const CONFETTI = Array.from({ length: 26 }, (_, index) => ({
  left: (index * 37) % 100,
  delay: (index % 9) * 0.12,
  duration: 1.5 + (index % 5) * 0.22,
  color: ['#0d9488', '#f59e0b', '#ef4444', '#3b82f6', '#22c55e'][index % 5],
  rotate: (index * 53) % 360,
}))

const charityById = (id: string) => CHARITIES.find((item) => item.id === id) ?? CHARITIES[0]

export default function StakingTab({ theme }: { theme: LanguageTheme }) {
  const solBalance = useAppStore((s) => s.solBalance)
  const currency = useAppStore((s) => s.currency)
  const defaultCharity = useAppStore((s) => s.defaultCharity)
  const completedNodes = useAppStore((s) => s.completedNodes)
  const languageLevel = useAppStore((s) => s.languageLevel)
  const stakes = useAppStore((s) => s.stakes)
  const lockStake = useAppStore((s) => s.lockStake)
  const resolveStake = useAppStore((s) => s.resolveStake)
  const showBanner = useAppStore((s) => s.showBanner)

  const [goalId, setGoalId] = useState(GOALS[0].id)
  const [amountInput, setAmountInput] = useState('')
  const [durationDays, setDurationDays] = useState(STAKING_CONFIG.durations[1] ?? STAKING_CONFIG.durations[0])
  const [charityId, setCharityId] = useState(
    CHARITIES.some((item) => item.id === defaultCharity) ? defaultCharity : CHARITIES[0].id,
  )
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [resultId, setResultId] = useState<string | null>(null)
  const [confetti, setConfetti] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 450)
    return () => window.clearTimeout(timer)
  }, [])

  const goal = GOALS.find((item) => item.id === goalId) ?? GOALS[0]
  const charity = charityById(charityId)
  const amount = Number(amountInput.replace(',', '.')) || 0
  const belowMin = amount > 0 && amount < STAKING_CONFIG.minStake
  const overBalance = amount > solBalance
  const invalid = amount <= 0 || amount < STAKING_CONFIG.minStake || overBalance
  const breakdown = computeStakeBreakdown(amount)

  const activeStake = stakes.find((item) => item.status === 'active')
  const resultStake = resultId ? stakes.find((item) => item.id === resultId) : null
  const history = stakes.filter((item) => item.status !== 'active')

  const money = (sol: number) =>
    currency === 'SOL' ? formatSOL(sol) : formatCurrency(sol / RATES.SOL, currency)

  const activeProgress = useMemo(() => {
    if (!activeStake) return 0
    const stakeGoal = GOALS.find((item) => item.id === activeStake.goalId)
    if (stakeGoal && stakeGoal.nodes.length > 0) {
      const done = stakeGoal.nodes.filter((id) => completedNodes.includes(id)).length
      return Math.round((done / stakeGoal.nodes.length) * 100)
    }
    if (languageLevel === 'B1') return 100
    return Math.min(90, Math.round((completedNodes.length / ROADMAP_NODES.length) * 70))
  }, [activeStake, completedNodes, languageLevel])

  const remainingDays = activeStake
    ? Math.max(0, Math.ceil((new Date(activeStake.deadline).getTime() - Date.now()) / 86400000))
    : 0

  if (loading) {
    return (
      <div className="animate-pulse space-y-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-slate-200" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3 w-24 rounded bg-slate-200" />
              <div className="h-2.5 w-40 rounded bg-slate-100" />
            </div>
          </div>
          <div className="mt-3 h-10 rounded-2xl bg-slate-100" />
          <div className="mt-2 h-10 rounded-2xl bg-slate-100" />
          <div className="mt-2 h-10 rounded-2xl bg-slate-100" />
          <div className="mt-3 h-3 w-1/3 rounded bg-slate-100" />
          <div className="mt-2 h-10 rounded-2xl bg-slate-100" />
          <div className="mt-3 h-10 rounded-2xl bg-teal-50" />
        </div>
        <div className="h-24 rounded-3xl bg-slate-100" />
      </div>
    )
  }

  const handleLock = (signature: string) => {
    if (invalid || activeStake) return
    const now = Date.now()
    const stake: Stake = {
      id: `stake-${now}`,
      goalId: goal.id,
      goalTitle: goal.title,
      amount,
      durationDays,
      charityId,
      createdAt: new Date(now).toISOString(),
      deadline: new Date(now + durationDays * 86400000).toISOString(),
      status: 'active',
      txSignature: signature,
    }
    lockStake(stake)
    setAmountInput('')
    showBanner(`“${goal.title}” locked ${formatSOL(amount)}`, 'success')
  }

  const handleSuccess = () => {
    if (!activeStake) return
    resolveStake(activeStake.id, 'success')
    setResultId(activeStake.id)
    setConfetti(true)
    showBanner(`${formatSOL(activeStake.amount)} refunded · Challenge Champion badge earned`, 'success')
    window.setTimeout(() => setConfetti(false), 2800)
  }

  const handleFail = () => {
    if (!activeStake) return
    resolveStake(activeStake.id, 'failed')
    setResultId(activeStake.id)
    showBanner('Challenge marked failed · donation completed', 'info')
  }

  return (
    <div className="relative">
      <style>{`
        @keyframes stake-confetti {
          0% { transform: translateY(-12px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(440px) rotate(720deg); opacity: 0; }
        }
      `}</style>

      {confetti && (
        <div className="pointer-events-none absolute inset-0 z-[1200] overflow-hidden">
          {CONFETTI.map((piece, index) => (
            <span
              key={index}
              className="absolute top-0 h-2.5 w-1.5 rounded-sm"
              style={{
                left: `${piece.left}%`,
                backgroundColor: piece.color,
                transform: `rotate(${piece.rotate}deg)`,
                animation: `stake-confetti ${piece.duration}s ease-in ${piece.delay}s forwards`,
              }}
            />
          ))}
        </div>
      )}

      {!activeStake && (
        <div className="space-y-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-2xl"
                style={{ backgroundColor: `${theme.primary}14`, color: theme.primary }}
              >
                <Flame size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800">New challenge</h2>
                <p className="text-[11px] text-slate-500">Stake on Solana toward your goal</p>
              </div>
            </div>

            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Goal</p>
            <div className="space-y-1.5">
              {GOALS.map((item) => {
                const selected = item.id === goalId
                return (
                  <button
                    key={item.id}
                    onClick={() => setGoalId(item.id)}
                    className={`flex w-full items-start gap-2 rounded-2xl border px-3 py-2.5 text-left transition-colors ${
                      selected ? 'border-teal-500 bg-teal-50/60' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        selected ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-300 text-transparent'
                      }`}
                    >
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span className={`text-xs leading-snug ${selected ? 'font-semibold text-teal-900' : 'text-slate-600'}`}>
                      {item.title}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="mt-3">
              <div className="mb-1.5 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Amount</p>
                <p className="text-[10px] text-slate-400">
                  Balance: <span className="font-semibold text-slate-600">{formatSOL(solBalance)}</span>
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                <Coins size={16} className="text-teal-600" />
                <input
                  value={amountInput}
                  onChange={(event) => setAmountInput(event.target.value)}
                  inputMode="decimal"
                  placeholder={`At least ${STAKING_CONFIG.minStake} SOL`}
                  className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400"
                />
                <span className="text-xs font-semibold text-slate-500">SOL</span>
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                {QUICK_AMOUNTS.map((value) => (
                  <button
                    key={value}
                    onClick={() => setAmountInput(String(value))}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600"
                  >
                    {value} SOL
                  </button>
                ))}
                <span className="ml-auto text-[10px] text-slate-400">
                  Min {formatSOL(STAKING_CONFIG.minStake)}
                </span>
              </div>
              {amount > 0 && (
                <p className="mt-1.5 text-[10px] text-slate-400">≈ {money(amount)}</p>
              )}
              {(belowMin || overBalance) && (
                <p className="mt-1.5 text-[11px] font-medium text-rose-600">
                  {belowMin
                    ? `You can lock at least ${formatSOL(STAKING_CONFIG.minStake)}.`
                    : `Your balance is ${formatSOL(solBalance)} — lower the amount.`}
                </p>
              )}
            </div>

            <div className="mt-3">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Duration</p>
              <div className="grid grid-cols-3 gap-1.5">
                {STAKING_CONFIG.durations.map((days) => {
                  const selected = days === durationDays
                  return (
                    <button
                      key={days}
                      onClick={() => setDurationDays(days)}
                      className={`flex flex-col items-center rounded-2xl border py-2 transition-colors ${
                        selected ? 'border-teal-500 bg-teal-50/60 text-teal-700' : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      <CalendarDays size={14} />
                      <span className="mt-0.5 text-xs font-bold">{days} days</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-3">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Charity
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {CHARITIES.map((item) => {
                  const selected = item.id === charityId
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCharityId(item.id)}
                      className={`rounded-2xl border p-2.5 text-left transition-colors ${
                        selected ? 'border-teal-500 bg-teal-50/60' : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-1">
                        <Gift size={12} className={selected ? 'text-teal-600' : 'text-slate-400'} />
                        <p className={`text-[11px] font-semibold ${selected ? 'text-teal-900' : 'text-slate-700'}`}>
                          {item.name}
                        </p>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-slate-400">{item.desc}</p>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center gap-1.5">
              <Sparkles size={14} className="text-amber-500" />
              <h3 className="text-sm font-bold text-slate-800">Live summary</h3>
            </div>
            <div className="space-y-2 text-[11px] leading-relaxed">
              <div className="rounded-2xl bg-emerald-50 px-3 py-2 text-emerald-800">
                <span className="font-semibold">If you succeed:</span> full {formatSOL(amount)} refund +
                a special badge.
              </div>
              <div className="rounded-2xl bg-rose-50/70 px-3 py-2 text-rose-800">
                <span className="font-semibold">If you fail:</span> {formatSOL(breakdown.loss)} (%
                {STAKING_CONFIG.failLossPercent}) is lost. Of that, {formatSOL(breakdown.fee)} (%
                {STAKING_CONFIG.platformFeePercent}) is a platform fee, {formatSOL(breakdown.donation)}{' '}
                is donated to {charity.name}; the remaining {formatSOL(breakdown.refund)} is refunded to you.
                <p className="mt-1 text-[10px] text-rose-500">
                  ≈ {money(breakdown.loss)} lost · {money(breakdown.fee)} fee ·{' '}
                  {money(breakdown.donation)} donated · {money(breakdown.refund)} refunded
                </p>
              </div>
            </div>
            <button
              disabled={invalid}
              onClick={() => setConfirmOpen(true)}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold text-white shadow-sm transition-opacity disabled:opacity-40"
              style={{ backgroundColor: theme.primary }}
            >
              <Lock size={15} /> Lock Challenge
            </button>
          </div>
        </div>
      )}

      {activeStake && (
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-teal-600">Active challenge</p>
              <h2 className="mt-0.5 text-sm font-bold leading-snug text-slate-800">{activeStake.goalTitle}</h2>
            </div>
            <div className="shrink-0 rounded-2xl bg-teal-50 px-2.5 py-1 text-center">
              <p className="text-sm font-bold text-teal-700">{remainingDays}</p>
              <p className="text-[9px] text-teal-600">days left</p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-2xl bg-slate-50 px-3 py-2">
              <p className="text-[10px] text-slate-400">Locked amount</p>
              <p className="text-xs font-bold text-slate-800">{formatSOL(activeStake.amount)}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-3 py-2">
              <p className="text-[10px] text-slate-400">Duration</p>
              <p className="text-xs font-bold text-slate-800">{activeStake.durationDays} days</p>
            </div>
          </div>

          <div className="mt-3">
            <div className="mb-1 flex items-center justify-between text-[10px] text-slate-400">
              <span>Progress</span>
              <span className="font-semibold text-slate-600">{activeProgress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${activeProgress}%`, backgroundColor: theme.primary }}
              />
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 rounded-2xl bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-800">
            <Gift size={13} /> Donation: {charityById(activeStake.charityId).name}
          </div>

          <div className="mt-3 rounded-2xl border border-dashed border-slate-200 p-2.5">
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Demo controls
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={handleSuccess}
                className="flex items-center justify-center gap-1 rounded-xl bg-emerald-600 py-2 text-[11px] font-semibold text-white"
              >
                <BadgeCheck size={13} /> Mark success
              </button>
              <button
                onClick={handleFail}
                className="flex items-center justify-center gap-1 rounded-xl bg-slate-600 py-2 text-[11px] font-semibold text-white"
              >
                <XCircle size={13} /> Mark failure
              </button>
            </div>
          </div>
        </div>
      )}

      {resultStake && (
        <div className="mt-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          {resultStake.status === 'success' ? (
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <Trophy size={24} />
              </div>
              <h3 className="mt-2 text-sm font-bold text-slate-800">Challenge complete!</h3>
              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                {formatSOL(resultStake.amount)} locked amount refunded and the “Challenge Champion” badge
                was added to your passport.
              </p>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                  <XCircle size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Challenge failed</h3>
                  <p className="text-[10px] text-slate-500">Transparent loss and donation breakdown</p>
                </div>
              </div>
              <div className="mt-2.5 space-y-1.5 text-[11px]">
                {[
                  { label: 'Lost', value: resultStake.breakdown?.loss ?? 0, tone: 'text-rose-600' },
                  { label: 'Platform fee', value: resultStake.breakdown?.fee ?? 0, tone: 'text-slate-600' },
                  {
                    label: `Donation · ${charityById(resultStake.charityId).name}`,
                    value: resultStake.breakdown?.donation ?? 0,
                    tone: 'text-amber-700',
                  },
                  { label: 'Refunded to you', value: resultStake.breakdown?.refund ?? 0, tone: 'text-emerald-600' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-1.5">
                    <span className="text-slate-500">{row.label}</span>
                    <span className={`font-semibold ${row.tone}`}>{formatSOL(row.value)}</span>
                  </div>
                ))}
              </div>
              {resultStake.donationTxSignature && (
                <div className="mt-2 flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-2 text-[10px] text-amber-800">
                  <Gift size={12} /> Donation tx:{' '}
                  <span className="font-mono font-semibold">{resultStake.donationTxSignature}</span>
                </div>
              )}
              <p className="mt-1.5 text-[10px] text-slate-400">
                Refund added to your balance; donation sent to the charity.
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">Past challenges</h3>
          <span className="text-[10px] text-slate-400">{history.length} records</span>
        </div>
        <div className="space-y-2">
          {history.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-semibold leading-snug text-slate-700">{item.goalTitle}</p>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold ${
                    item.status === 'success'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-rose-50 text-rose-600'
                  }`}
                >
                  {item.status === 'success' ? 'Successful' : 'Donated'}
                </span>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <CalendarDays size={11} />
                  {new Date(item.createdAt).toLocaleDateString('en-US', {
                    day: 'numeric',
                    month: 'short',
                  })}
                  {' · '}
                  {item.durationDays} days
                </span>
                <span className="font-semibold text-slate-600">{formatSOL(item.amount)}</span>
              </div>
              {item.status === 'success' ? (
                <p className="mt-1 flex items-center gap-1 text-[10px] text-emerald-600">
                  <CheckCircle2 size={11} /> Fully refunded + badge
                </p>
              ) : (
                <p className="mt-1 flex items-center gap-1 text-[10px] text-amber-700">
                  <Gift size={11} /> {formatSOL(item.breakdown?.donation ?? 0)} ·{' '}
                  {charityById(item.charityId).name}
                </p>
              )}
            </div>
          ))}
          {history.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-8 text-center">
              <p className="text-sm font-semibold text-slate-800">No past challenges yet</p>
              <p className="mt-1 text-xs text-slate-500">Create your first challenge to build your history.</p>
            </div>
          )}
        </div>
      </div>

      <StakeConfirmSheet
        open={confirmOpen}
        goalTitle={goal.title}
        amount={amount}
        durationDays={durationDays}
        charityName={charity.name}
        loss={breakdown.loss}
        fee={breakdown.fee}
        donation={breakdown.donation}
        refund={breakdown.refund}
        currency={currency}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleLock}
      />
    </div>
  )
}
