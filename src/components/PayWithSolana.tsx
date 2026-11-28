import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, Loader2, Minus, Plus, ShieldCheck, Sparkles, X } from 'lucide-react'
import type { Place } from '../mock/places'
import { RATES } from '../config/rates'
import { resolveSpendCategory } from '../config/stamps'
import { useAppStore } from '../store/useAppStore'
import { calcCashbackRate, formatRate } from '../utils/cashback'
import { buildQrMatrix } from '../utils/exportCard'
import { formatSOL, formatTRY } from '../utils/format'
import CashbackMeter from './CashbackMeter'

function SolanaPayQr({ seed }: { seed: string }) {
  const matrix = buildQrMatrix(seed, 25)
  return (
    <div className="mx-auto w-fit rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
      <svg viewBox="0 0 25 25" className="h-40 w-40" shapeRendering="crispEdges">
        {matrix.map((row, y) =>
          row.map((value, x) =>
            value ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#0f172a" /> : null,
          ),
        )}
      </svg>
    </div>
  )
}

const makeSignature = () =>
  `5Kd${Math.random().toString(36).slice(2, 7)}...${Math.random().toString(36).slice(2, 6)}`

export default function PayWithSolana({ place, onClose }: { place: Place; onClose: () => void }) {
  const totalKm = useAppStore((s) => s.totalKm)
  const visitedPlaces = useAppStore((s) => s.visitedPlaces)
  const cards = useAppStore((s) => s.cards)
  const solBalance = useAppStore((s) => s.solBalance)
  const applyPayment = useAppStore((s) => s.applyPayment)
  const products = useMemo(() => place.products.filter((product) => product.priceTRY > 0), [place])
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(products.map((product, index) => [product.name, index === 0 ? 1 : 0])),
  )
  const [step, setStep] = useState<'cart' | 'processing' | 'success'>('cart')
  const [signature, setSignature] = useState('')
  const [paidSol, setPaidSol] = useState(0)
  const [earnedCashback, setEarnedCashback] = useState(0)
  const [displayCashback, setDisplayCashback] = useState(0)
  const [balanceAfter, setBalanceAfter] = useState(solBalance)
  const animationRef = useRef<number | null>(null)

  const boost = place.type === 'partner' ? (place.cashbackBoost ?? 0) : 0
  const rate = calcCashbackRate(totalKm, visitedPlaces.length, cards.length, boost)
  const totalTRY = products.reduce(
    (sum, product) => sum + product.priceTRY * (quantities[product.name] ?? 0),
    0,
  )
  const totalSol = Math.round(totalTRY * RATES.SOL * 10000) / 10000
  const cashbackTRY = Math.round(totalTRY * rate * 100) / 100

  const changeQty = (name: string, delta: number) => {
    setQuantities((current) => ({
      ...current,
      [name]: Math.max(0, Math.min(9, (current[name] ?? 0) + delta)),
    }))
  }

  useEffect(() => {
    if (step !== 'success') return
    const start = performance.now()
    const duration = 1100
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - progress) ** 3
      setDisplayCashback(earnedCashback * eased)
      if (progress < 1) animationRef.current = requestAnimationFrame(tick)
    }
    animationRef.current = requestAnimationFrame(tick)
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [step, earnedCashback])

  const confirm = () => {
    if (totalTRY <= 0 || step !== 'cart') return
    const sig = makeSignature()
    setSignature(sig)
    setPaidSol(totalSol)
    setStep('processing')
    window.setTimeout(() => {
      setBalanceAfter(Math.round(Math.max(0, solBalance - totalSol) * 10000) / 10000)
      setEarnedCashback(cashbackTRY)
      applyPayment({
        merchant: place.name,
        amountSol: totalSol,
        amountTRY: totalTRY,
        cashbackTRY,
        signature: sig,
        category: resolveSpendCategory(place.name),
      })
      setStep('success')
    }, 1500)
  }

  const kmText = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(totalKm)

  return (
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget && step !== 'processing') onClose()
      }}
      className="fixed left-1/2 top-1/2 z-[2100] flex h-[100dvh] w-full -translate-x-1/2 -translate-y-1/2 items-end justify-center overflow-hidden bg-slate-900/70 backdrop-blur-sm min-[500px]:h-[calc(100dvh-1.5rem)] min-[500px]:max-h-[844px] min-[500px]:w-[390px] min-[500px]:rounded-[2.5rem]"
    >
      <style>{`
        @keyframes pay-pop { 0% { transform: scale(.6); opacity: 0 } 60% { transform: scale(1.08) } 100% { transform: scale(1); opacity: 1 } }
        @keyframes pay-draw { from { stroke-dashoffset: 48 } to { stroke-dashoffset: 0 } }
        @keyframes pay-slide { from { transform: translateY(24px); opacity: .4 } to { transform: translateY(0); opacity: 1 } }
      `}</style>

      <div className="max-h-[92%] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl" style={{ animation: 'pay-slide 260ms ease-out' }}>
        {step === 'cart' && (
          <div className="p-5 pb-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-teal-600">
                  Pay with Solana
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-slate-800">{place.name}</h2>
                <p className="text-xs text-slate-500">Partner venue · extra cashback</p>
              </div>
              <button
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              {products.map((product) => {
                const qty = quantities[product.name] ?? 0
                return (
                  <div
                    key={product.name}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 px-3 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">{product.name}</p>
                      <p className="text-[11px] text-slate-500">{formatTRY(product.priceTRY)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => changeQty(product.name, -1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-600"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-5 text-center text-sm font-bold text-slate-800">{qty}</span>
                      <button
                        onClick={() => changeQty(product.name, 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-50 text-teal-600"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-700">
              <Sparkles size={14} />
              This venue's Gezgin Cashback rate is {formatRate(rate)}% (+{formatRate(boost)}% venue bonus)
            </div>

            <div className="mt-4 rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Total</span>
                <span className="font-bold text-slate-800">{formatTRY(totalTRY)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-sm">
                <span className="text-slate-500">SOL equivalent</span>
                <span className="font-bold text-teal-600">{formatSOL(totalSol)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-xs">
                <span className="text-slate-400">Cashback you'll earn</span>
                <span className="font-semibold text-amber-600">+{formatTRY(cashbackTRY)}</span>
              </div>
            </div>

            <div className="mt-4">
              <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Solana Pay
              </p>
              <SolanaPayQr seed={`solana-pay-${place.id}-${totalTRY}`} />
            </div>

            <button
              onClick={confirm}
              disabled={totalTRY <= 0}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ab9ff2] py-3.5 text-sm font-bold text-white shadow-sm transition-opacity disabled:opacity-50"
            >
              <ShieldCheck size={17} />
              Approve with Phantom
            </button>
            <p className="mt-2 text-center text-[10px] text-slate-400">
              Demo payment · no real on-chain transaction
            </p>
          </div>
        )}

        {step === 'processing' && (
          <div className="flex min-h-[340px] flex-col items-center justify-center px-6 py-10 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600">
              <Loader2 size={30} className="animate-spin" />
            </span>
            <h2 className="mt-5 text-lg font-bold text-slate-800">Awaiting Phantom approval</h2>
            <p className="mt-1 text-sm text-slate-500">
              Verifying the signature on the Solana network, this takes a few seconds.
            </p>
            <div className="mt-6 w-full rounded-xl bg-slate-50 px-4 py-3 text-left">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Venue</span>
                <span className="font-semibold text-slate-700">{place.name}</span>
              </div>
              <div className="mt-1 flex justify-between text-xs">
                <span className="text-slate-500">Amount</span>
                <span className="font-semibold text-slate-700">{formatSOL(totalSol)}</span>
              </div>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="px-5 pb-7 pt-7 text-center">
            <div
              className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg"
              style={{ animation: 'pay-pop 500ms ease-out' }}
            >
              <svg viewBox="0 0 40 40" className="h-10 w-10">
                <path
                  d="M11 21 L17 27 L30 14"
                  fill="none"
                  stroke="white"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="48"
                  style={{ animation: 'pay-draw 520ms ease-out 180ms both' }}
                />
              </svg>
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-800">Payment successful</h2>
            <p className="mt-1 text-sm text-slate-500">{place.name} · Verified with Solana</p>

            <div className="mx-auto mt-4 w-full rounded-2xl border border-slate-200 bg-slate-50 p-3 text-left">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Transaction signature</span>
                <span className="font-mono font-semibold text-slate-700">{signature}</span>
              </div>
              <div className="mt-1 flex justify-between text-xs">
                <span className="text-slate-500">Spent</span>
                <span className="font-semibold text-slate-700">−{formatSOL(paidSol)}</span>
              </div>
              <div className="mt-1 flex justify-between text-xs">
                <span className="text-slate-500">Remaining SOL</span>
                <span className="font-semibold text-teal-600">{formatSOL(balanceAfter)}</span>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-gradient-to-br from-amber-50 to-teal-50 p-4 ring-1 ring-amber-200/70">
              <p className="flex items-center justify-center gap-1.5 text-xs font-bold text-amber-700">
                <Sparkles size={14} />
                Your Gezgin Cashback: {formatRate(rate)}%
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                because you traveled {kmText} km, visited {visitedPlaces.length} places and collected {cards.length} cards
              </p>
              <p className="mt-2 text-3xl font-extrabold text-teal-600">
                +{formatTRY(displayCashback)}
              </p>
              <p className="text-[10px] font-medium text-slate-400">added to your cashback balance</p>
            </div>

            <div className="mt-4 text-left">
              <CashbackMeter boost={boost} dark={false} compact />
            </div>

            <button
              onClick={onClose}
              className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-teal-600 py-3 text-sm font-semibold text-white shadow-sm"
            >
              <ChevronLeft size={16} />
              Back to Explore
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
