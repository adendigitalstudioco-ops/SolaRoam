import type { FiatCurrency } from '../../config/rates'
import type { WalletTransaction } from '../../store/useAppStore'
import { formatFiatFromTRY } from '../../utils/format'
import {
  formatSolAmount,
  formatTransactionWhen,
  paymentMethodLabel,
  transactionAmountSol,
  transactionAmountTry,
  transactionDirection,
  transactionTypeLabel,
} from '../../utils/payments'
import Icon, { type IconName } from '../Icon'

type PaymentRowProps = {
  transaction: WalletTransaction
  cashback?: WalletTransaction
  fiatCurrency: FiatCurrency
  onClick?: () => void
  compact?: boolean
}

function avatarIcon(transaction: WalletTransaction): IconName {
  if (transaction.icon) return transaction.icon
  if (transaction.type === 'cashback') return 'sparkles'
  if (transaction.type === 'sent') return 'arrow-up'
  if (transaction.type === 'received') return 'arrow-down'
  return 'wallet'
}

function avatarTone(transaction: WalletTransaction): string {
  if (transaction.type === 'cashback') return 'payment-avatar--cashback'
  if (transaction.type === 'sent') return 'payment-avatar--sent'
  if (transaction.type === 'received') return 'payment-avatar--received'
  if (transaction.category === 'cafe') return 'payment-avatar--cafe'
  if (transaction.category === 'travel') return 'payment-avatar--travel'
  if (transaction.category === 'shopping') return 'payment-avatar--shopping'
  return 'payment-avatar--other'
}

function methodIcon(transaction: WalletTransaction): IconName {
  if (transaction.method === 'nfc') return 'nfc'
  if (transaction.method === 'transfer') return 'landmark'
  return 'qr-code'
}

function cashbackLabel(cashback: WalletTransaction): string {
  return `+${formatSolAmount(transactionAmountSol(cashback))} cashback`
}

export default function PaymentRow({
  transaction,
  cashback,
  fiatCurrency,
  onClick,
  compact = false,
}: PaymentRowProps) {
  const incoming = transactionDirection(transaction) === 'in'
  const amountSol = transactionAmountSol(transaction)
  const amountTry = transactionAmountTry(transaction)
  const sign = incoming ? '+' : '−'
  const typeLabel = transactionTypeLabel(transaction)
  const method = paymentMethodLabel(transaction)
  const showCashback = Boolean(cashback) && transaction.type === 'payment'
  const secondaryLabel = showCashback
    ? cashbackLabel(cashback as WalletTransaction)
    : typeLabel

  return (
    <button
      type="button"
      onClick={onClick}
      className={`payment-row app-press ${compact ? 'payment-row--compact' : ''}`}
      aria-label={`${transaction.title}, ${sign}${formatSolAmount(amountSol)}, ${typeLabel}. Open details`}
    >
      <span className={`payment-avatar ${avatarTone(transaction)}`} aria-hidden="true">
        <Icon name={avatarIcon(transaction)} size={compact ? 18 : 20} strokeWidth={1.9} />
      </span>

      <span className="min-w-0 flex-1 text-left">
        <span className="payment-row__title block truncate">{transaction.title}</span>
        <span className="payment-row__when mt-0.5 block">
          {formatTransactionWhen(transaction.createdAt)}
        </span>
        <span className="mt-1 flex min-w-0 items-center gap-1.5">
          <span
            className={`payment-cashback ${
              showCashback ? 'payment-cashback--earned' : 'payment-cashback--neutral'
            }`}
          >
            {showCashback && (
              <span className="payment-cashback__dot" aria-hidden="true" />
            )}
            {secondaryLabel}
          </span>
          <span className="payment-method" title={method} aria-label={method}>
            <Icon name={methodIcon(transaction)} size={12} strokeWidth={2} />
          </span>
        </span>
      </span>

      <span className="shrink-0 text-right">
        <span className={`payment-row__amount block ${incoming ? 'text-emerald-600' : ''}`}>
          {sign}
          {formatSolAmount(amountSol)}
        </span>
        <span className="payment-row__fiat mt-0.5 block">
          ≈ {formatFiatFromTRY(amountTry, fiatCurrency)}
        </span>
      </span>
    </button>
  )
}
