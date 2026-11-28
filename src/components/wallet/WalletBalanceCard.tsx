import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import Icon from '../Icon'
import {
  FIAT_SYMBOLS,
  SOL_RATES,
  SUPPORTED_CURRENCIES,
  type FiatCurrency,
} from '../../config/rates'
import { useAppStore } from '../../store/useAppStore'
import { formatFiatFromTRY, formatSolBalance } from '../../utils/format'
import { useCountUp } from '../../utils/useCountUp'

function SolanaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 397 312" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="wallet-solana-mark" x1="0" y1="0" x2="397" y2="312" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9945FF" />
          <stop offset="100%" stopColor="#14F195" />
        </linearGradient>
      </defs>
      <path
        d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h317.4c3.5 0 5.3 4.3 2.8 6.8l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H5.4c-3.5 0-5.3-4.3-2.8-6.8l62-62.7z"
        fill="url(#wallet-solana-mark)"
      />
      <path
        d="M64.6 3.8C67 1.4 70.3 0 73.8 0h317.4c3.5 0 5.3 4.3 2.8 6.8l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H5.4c-3.5 0-5.3-4.3-2.8-6.8L64.6 3.8z"
        fill="url(#wallet-solana-mark)"
      />
      <path
        d="M333.1 120.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.5c-3.5 0-5.3 4.3-2.8 6.8l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h317.4c3.5 0 5.3-4.3 2.8-6.8l-62.7-62.7z"
        fill="url(#wallet-solana-mark)"
      />
    </svg>
  )
}

type WalletBalanceCardProps = {
  solBalance: number
  change24hPercent: number
}

export default function WalletBalanceCard({ solBalance, change24hPercent }: WalletBalanceCardProps) {
  const currency = useAppStore((s) => s.currency)
  const setCurrency = useAppStore((s) => s.setCurrency)
  const hideBalanceByDefault = useAppStore((s) => s.hideBalanceByDefault)
  const [hidden, setHidden] = useState(hideBalanceByDefault)

  const fiatCurrency: FiatCurrency = SUPPORTED_CURRENCIES.includes(currency as FiatCurrency)
    ? (currency as FiatCurrency)
    : 'TRY'

  const animatedBalance = useCountUp(solBalance)
  const tryValue = animatedBalance * SOL_RATES.TRY
  const positive = change24hPercent >= 0
  const changeLabel = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(Math.abs(change24hPercent))

  return (
    <div className="glass glass--card wallet-card relative z-10 mt-5 p-5">
      <div className="relative z-10 flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-2 pt-1 text-[11px] font-semibold tracking-[0.18em] text-[#0E7C86] uppercase">
          <Icon name="wallet" size={14} />
          Total Balance
        </span>

        <div
          role="group"
          aria-label="Currency"
          className="flex shrink-0 items-center gap-0.5 rounded-full border border-white/70 bg-white/55 p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
        >
          {SUPPORTED_CURRENCIES.map((code) => {
            const active = code === fiatCurrency
            return (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                aria-pressed={active}
                aria-label={`Currency ${code}`}
                className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-bold transition-colors ${
                  active
                    ? 'bg-[#0E7C86] text-white shadow-[0_2px_8px_-2px_rgba(14,124,134,0.65)]'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {FIAT_SYMBOLS[code]}
              </button>
            )
          })}
        </div>
      </div>

      <div className="relative z-10 mt-6 flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-2">
          <span className="text-[2.65rem] leading-none font-bold tracking-tight text-slate-800 tabular-nums">
            {hidden ? '••••' : formatSolBalance(animatedBalance)}
          </span>
          <span className="mt-1 text-sm font-semibold text-slate-400">SOL</span>
          <SolanaMark className="mt-0.5 h-6 w-[30px] shrink-0 drop-shadow-[0_2px_6px_rgba(153,69,255,0.35)]" />
        </div>

        <div className="mt-2 flex items-center gap-1.5">
          <span className="text-sm font-medium text-slate-500 tabular-nums">
            {hidden ? '≈ ••••' : `≈ ${formatFiatFromTRY(tryValue, fiatCurrency)}`}
          </span>
          <button
            type="button"
            onClick={() => setHidden((value) => !value)}
            aria-label={hidden ? 'Show balance' : 'Hide balance'}
            aria-pressed={hidden}
            className="flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/60 hover:text-slate-600 active:scale-95"
          >
            {hidden ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between">
        <span className="text-[11px] font-medium text-slate-400">Last 24 hours</span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold tabular-nums ${
            positive
              ? 'bg-emerald-500/12 text-emerald-600'
              : 'bg-rose-500/12 text-rose-600'
          }`}
        >
          <span aria-hidden="true">{positive ? '▲' : '▼'}</span>
          {changeLabel}%
        </span>
      </div>
    </div>
  )
}
