import { useMemo, useState } from 'react'
import Icon from '../Icon'
import PaymentHistoryPage from './PaymentHistoryPage'
import PaymentRow from './PaymentRow'
import type { FiatCurrency } from '../../config/rates'
import { useAppStore } from '../../store/useAppStore'
import {
  asFiatCurrency,
  CASHBACK_SUMMARY,
  cashbackProgress,
  findCashbackForPayment,
  formatSolAmount,
  formatTryWhole,
  nextCashbackLevelSol,
} from '../../utils/payments'

const RECENT_PAYMENT_LIMIT = 5

export default function WalletPayments() {
  const transactions = useAppStore((state) => state.transactions)
  const currency = useAppStore((state) => state.currency)
  const fiatCurrency: FiatCurrency = asFiatCurrency(currency)

  const [historyOpen, setHistoryOpen] = useState(false)
  const [initialTransactionId, setInitialTransactionId] = useState<string | null>(null)

  const recentPayments = useMemo(
    () =>
      transactions
        .filter((transaction) => transaction.type === 'payment')
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
        .slice(0, RECENT_PAYMENT_LIMIT),
    [transactions],
  )

  const openHistory = (transactionId?: string) => {
    setInitialTransactionId(transactionId ?? null)
    setHistoryOpen(true)
  }

  const closeHistory = () => {
    setHistoryOpen(false)
    setInitialTransactionId(null)
  }

  return (
    <section className="relative z-10 mt-7">
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[17px] font-bold tracking-tight text-slate-800">
            Recent Payments &amp; Cashback
          </h2>
          <p className="mt-0.5 text-[11px] font-medium text-slate-400">
            This month's cashback and your recent payments
          </p>
        </div>
        <button
          type="button"
          onClick={() => openHistory()}
          className="stamp-collection-link app-press"
        >
          View All
          <Icon name="chevron-right" size={13} />
        </button>
      </div>

      <div className="payment-summary mt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-600">
              Cashback earned this month
            </p>
            <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-slate-800">
              <span className="text-[26px] leading-none font-bold tracking-tight tabular-nums">
                {formatSolAmount(CASHBACK_SUMMARY.earnedSol)}
              </span>
              <span className="text-[12px] font-semibold text-slate-400 tabular-nums">
                ≈ {formatTryWhole(CASHBACK_SUMMARY.earnedTry)}
              </span>
            </p>
          </div>
          <span className="payment-summary__icon" aria-hidden="true">
            <Icon name="sparkles" size={19} strokeWidth={1.9} />
          </span>
        </div>

        <div className="mt-3.5">
          <div className="flex items-center justify-between gap-2 text-[10px] font-semibold text-slate-500">
            <span>Next level</span>
            <span className="tabular-nums">
              {formatSolAmount(nextCashbackLevelSol)} to go
            </span>
          </div>
          <div
            className="payment-progress mt-1.5"
            role="progressbar"
            aria-label="Cashback level"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(cashbackProgress * 100)}
          >
            <span style={{ width: `${cashbackProgress * 100}%` }} />
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] font-medium text-slate-400">
            <span>{Math.round(cashbackProgress * 100)}% complete</span>
            <span className="tabular-nums">
              {formatSolAmount(CASHBACK_SUMMARY.targetSol)} target
            </span>
          </div>
        </div>
      </div>

      <div className="payment-panel mt-3">
        {recentPayments.length > 0 ? (
          recentPayments.map((payment) => (
            <PaymentRow
              key={payment.id}
              transaction={payment}
              cashback={findCashbackForPayment(transactions, payment)}
              fiatCurrency={fiatCurrency}
              onClick={() => openHistory(payment.id)}
              compact
            />
          ))
        ) : (
          <div className="payment-empty">
            <span className="payment-empty__icon" aria-hidden="true">
              <Icon name="wallet" size={22} strokeWidth={1.7} />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-slate-700">No payments yet</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                Your first payment will appear here.
              </p>
            </div>
          </div>
        )}
      </div>

      <PaymentHistoryPage
        open={historyOpen}
        onClose={closeHistory}
        initialTransactionId={initialTransactionId}
      />
    </section>
  )
}
