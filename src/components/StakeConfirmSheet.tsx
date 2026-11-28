import { useEffect, useState } from 'react'
    import { CheckCircle2, ExternalLink, Loader2, ShieldCheck, X } from 'lucide-react'
    import type { CurrencyCode } from '../config/rates'
    import { RATES } from '../config/rates'
    import { stakeWithSolanaBackend } from '../services/solanaApi'
    import { useAppStore } from '../store/useAppStore'
    import { formatCurrency, formatSOL } from '../utils/format'

    export const FAKE_TX_SIGNATURE = '5Kd...x8P'

    type Props = {
      open: boolean
      goalTitle: string
      amount: number
      durationDays: number
      charityName: string
      loss: number
      fee: number
      donation: number
      refund: number
      currency: CurrencyCode
	onClose: () => void
      onConfirm: (signature: string) => void
  	}

    function money(sol: number, currency: CurrencyCode) {
      return currency === 'SOL' ? formatSOL(sol) : formatCurrency(sol / RATES.SOL, currency)
    }

    export default function StakeConfirmSheet({
      open,
      goalTitle,
      amount,
	durationDays,
      charityName,
      loss,
      fee,
      donation,
      refund,
	currency,
	onClose,
      onConfirm,
	}: Props) {
  	const [phase, setPhase] = useState<'review' | 'signing' | 'done'>('review')
      const [txSig, setTxSig] = useState('')

  	useEffect(() => {
        if (!open) return
        setPhase('review')
        setTxSig('')
      }, [open])

  	if (!open) return null

      const sign = async () => {
        setPhase('signing')
        try {
          const { wallet, signature, newBalance } = await stakeWithSolanaBackend(
            `goal-${Date.now()}`,
            goalTitle,
            amount,
          )
          setTxSig(signature)
          useAppStore.getState().setWalletAddress(wallet)
          useAppStore.getState().setSolBalance(newBalance)
          setPhase('done')
          onConfirm(signature)
        } catch (e: unknown) {
          useAppStore
            .getState()
            .showBanner(e instanceof Error ? e.message : 'Stake failed', 'error')
          setPhase('review')
        }
      }

      return (
        <div
          className="fixed left-1/2 top-1/2 z-[2000] flex h-[100dvh] w-full -translate-x-1/2 -translate-y-1/2 items-end justify-center overflow-hidden
          bg-slate-900/60 backdrop-blur-sm min-[500px]:h-[calc(100dvh-1.5rem)] min-[500px]:max-h-[844px] min-[500px]:w-[390px] min-[500px]:rounded-[2.5rem]"
          onClick={(event) => {
            if (event.target === event.currentTarget && phase !== 'signing') onClose()
          }}
        >
          <div className="w-full max-w-[390px] overflow-hidden rounded-t-3xl bg-white shadow-2xl min-[500px]:mb-3 min-[500px]:rounded-3xl">
            <div className="flex justify-center pt-2.5">
              <span className="h-1 w-10 rounded-full bg-slate-200" />
            </div>

            <div className="flex items-start justify-between px-5 pb-2 pt-3">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
    		  <ShieldCheck size={20} />
                </div>
                <div>
    		  <h3 className="text-base font-bold text-slate-900">Confirm challenge</h3>
    		  <p className="text-[11px] text-slate-500">Will be locked on Solana</p>
                </div>
              </div>
              <button
                onClick={onClose}
                disabled={phase === 'signing'}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 disabled:opacity-40"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2.5 px-5 pb-2">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3">
   <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Goal</p>
                <p className="mt-0.5 text-sm font-semibold leading-snug text-slate-800">{goalTitle}</p>
                <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-[10px] text-slate-400">Amount</p>
                    <p className="text-xs font-bold text-slate-800">{formatSOL(amount)}</p>
                  </div>
                  <div>
                <p className="text-[10px] text-slate-400">Duration</p>
                <p className="text-xs font-bold text-slate-800">{durationDays} days</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Donation</p>
                    <p className="truncate text-xs font-bold text-slate-800">{charityName}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-3 text-[11px] leading-relaxed text-emerald-800">
                <p className="font-semibold">If you succeed</p>
                <p>{formatSOL(amount)} refund + special badge.</p>
              </div>

              <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-3 text-[11px] leading-relaxed text-rose-800">
                <p className="font-semibold">If you fail</p>
                <p>
                  {money(loss, currency)} is lost. {money(fee, currency)} platform fee,{' '}
                  {money(donation, currency)} donated to {charityName}; {money(refund, currency)}{' '}
                  refunded to you.
                </p>
              </div>
            </div>

            <div className="px-5 pb-6 pt-3">
              {phase === 'review' && (
                <button
                  onClick={sign}
                  className="w-full rounded-2xl bg-teal-600 py-3 text-sm font-semibold text-white shadow-sm transition-colors active:bg-teal-700"
                >
                  Sign with wallet and lock
                </button>
              )}

              {phase === 'signing' && (
                <div className="flex flex-col items-center gap-2 rounded-2xl bg-slate-50 py-3">
                  <Loader2 size={22} className="animate-spin text-teal-600" />
                  <p className="text-xs font-medium text-slate-600">Confirming Solana transaction…</p>
                  <p className="text-[10px] text-slate-400">Waiting for wallet signature</p>
                </div>
              )}

              {phase === 'done' && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 size={16} /> Challenge locked
                  </div>
                  <div className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2">
                    <span className="truncate text-[11px] text-slate-500">
                      Transaction signature: <span className="font-mono font-semibold text-slate-700">{txSig.slice(0, 12)}…</span>
                    </span>
                    <a
                      href={`https://explorer.solana.com/tx/${txSig}?cluster=custom&customUrl=${encodeURIComponent('http://127.0.0.1:8899')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-teal-600"
                    >
                      Explorer <ExternalLink size={11} />
                    </a>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-full rounded-2xl bg-slate-800 py-3 text-sm font-semibold text-white shadow-sm"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )
    }