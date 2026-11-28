import { useEffect } from 'react'
import type { FiatCurrency } from '../../config/rates'
import type { WalletTransaction } from '../../store/useAppStore'
import { formatFiatFromTRY } from '../../utils/format'
import {
  explorerUrl,
  formatSolAmount,
  formatSolFee,
  formatTransactionDate,
  paymentMethodLabel,
  paymentStatusLabel,
  transactionAmountSol,
  transactionAmountTry,
  transactionDirection,
  transactionTypeLabel,
} from '../../utils/payments'
import Icon from '../Icon'

type TransactionDetailSheetProps = {
  transaction: WalletTransaction
  cashback?: WalletTransaction
  fiatCurrency: FiatCurrency
  onClose: () => void
}

function statusTone(transaction: WalletTransaction): string {
  if (transaction.status === 'pending') return 'payment-status--pending'
  if (transaction.status === 'failed') return 'payment-status--failed'
  return 'payment-status--confirmed'
}

export default function TransactionDetailSheet({
  transaction,
  cashback,
  fiatCurrency,
  onClose,
}: TransactionDetailSheetProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const incoming = transactionDirection(transaction) === 'in'
  const amountSol = transactionAmountSol(transaction)
  const amountTry = transactionAmountTry(transaction)
  const sign = incoming ? '+' : '−'
  const fee = transaction.feeSol ?? 0.000005
  const cashbackSol = cashback ? transactionAmountSol(cashback) : 0
  const cashbackTry = cashback ? transactionAmountTry(cashback) : 0

  return (
    <div className="payment-detail-layer" role="presentation">
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="payment-detail-backdrop"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-label="Transaction details"
        className="payment-detail-sheet"
      >
        <div className="flex shrink-0 justify-center pt-3 pb-1">
          <span className="h-1.5 w-11 rounded-full bg-slate-300/80" />
        </div>

        <div className="flex shrink-0 items-start justify-between gap-3 px-5 pb-2">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-600">
              {transactionTypeLabel(transaction)}
            </p>
            <h2 className="mt-0.5 truncate text-[20px] font-bold tracking-tight text-slate-800">
              {transaction.title}
            </h2>
            <p className="mt-1 text-[11px] font-medium text-slate-400">
              {formatTransactionDate(transaction.createdAt)}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/55 text-slate-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
          >
            <Icon name="x" size={15} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
          <div className="payment-detail-hero">
            <div className="flex items-center justify-between gap-3">
              <span className="payment-detail-hero__icon" aria-hidden="true">
                <Icon name={incoming ? 'arrow-down' : 'arrow-up'} size={20} strokeWidth={1.9} />
              </span>
              <span className={`payment-status ${statusTone(transaction)}`}>
                {paymentStatusLabel(transaction)}
              </span>
            </div>
            <p className="mt-4 text-[30px] leading-none font-bold tracking-tight text-slate-800 tabular-nums">
              {sign}
              {formatSolAmount(amountSol)}
            </p>
            <p className="mt-1 text-[12px] font-medium text-slate-500 tabular-nums">
              ≈ {formatFiatFromTRY(amountTry, fiatCurrency)}
            </p>
          </div>

          <div className="mt-4 space-y-2">
            <div className="payment-detail-row">
              <span className="payment-detail-row__icon">
                <Icon name="wallet" size={15} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="payment-detail-row__label">Transaction hash</p>
                <p className="payment-detail-row__value payment-detail-row__value--mono">
                  {transaction.signature}
                </p>
              </div>
            </div>

            <div className="payment-detail-row">
              <span className="payment-detail-row__icon">
                <Icon name="check" size={15} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="payment-detail-row__label">Status</p>
                <p className="payment-detail-row__value">{paymentStatusLabel(transaction)}</p>
              </div>
            </div>

            <div className="payment-detail-row">
              <span className="payment-detail-row__icon">
                <Icon name="landmark" size={15} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="payment-detail-row__label">Network fee</p>
                <p className="payment-detail-row__value">{formatSolFee(fee)}</p>
              </div>
            </div>

            <div className="payment-detail-row">
              <span className="payment-detail-row__icon">
                <Icon name="qr-code" size={15} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="payment-detail-row__label">Payment method</p>
                <p className="payment-detail-row__value">{paymentMethodLabel(transaction)}</p>
              </div>
            </div>

            {cashback && (
              <div className="payment-detail-row">
                <span className="payment-detail-row__icon">
                  <Icon name="sparkles" size={15} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="payment-detail-row__label">Cashback earned</p>
                  <p className="payment-detail-row__value text-emerald-600">
                    +{formatSolAmount(cashbackSol)} · ≈{' '}
                    {formatFiatFromTRY(cashbackTry, fiatCurrency)}
                  </p>
                </div>
              </div>
            )}
          </div>

          <a
            href={explorerUrl(transaction.signature)}
            target="_blank"
            rel="noopener noreferrer"
            className="payment-explorer-link mt-4"
          >
            <span className="payment-explorer-link__mark" aria-hidden="true">
              ◎
            </span>
            Open in Solana Explorer
            <Icon name="arrow-up-left" size={14} className="ml-auto" />
          </a>

          <p className="mt-3 text-center text-[10px] font-medium text-slate-400">
            Demo transaction · no real transfer on-chain
          </p>
        </div>
      </section>
    </div>
  )
}
