import { SOL_RATES, type FiatCurrency } from '../config/rates'
import type { WalletTransaction } from '../store/useAppStore'
import { normalizeTr } from './text'

export type PaymentFilter = 'all' | 'payment' | 'cashback' | 'sent' | 'received'

export type TransactionGroup = {
  key: string
  label: string
  transactions: WalletTransaction[]
}

export const CASHBACK_SUMMARY = {
  earnedSol: 0.042,
  earnedTry: 79,
  targetSol: 0.1,
} as const

export const nextCashbackLevelSol = Math.max(
  0,
  CASHBACK_SUMMARY.targetSol - CASHBACK_SUMMARY.earnedSol,
)

export const cashbackProgress = Math.min(
  1,
  CASHBACK_SUMMARY.earnedSol / CASHBACK_SUMMARY.targetSol,
)

export const TRANSACTION_FILTERS: { id: PaymentFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'payment', label: 'Payments' },
  { id: 'cashback', label: 'Cashback' },
  { id: 'sent', label: 'Sent' },
  { id: 'received', label: 'Received' },
]

export function asFiatCurrency(currency: string): FiatCurrency {
  if (currency === 'USD' || currency === 'EUR') return currency
  return 'TRY'
}

export function formatSolAmount(value: number, maxFractionDigits = 4): string {
  return `${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: maxFractionDigits,
  }).format(Math.abs(value))} SOL`
}

export function formatSolFee(value: number): string {
  return `${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 4,
    maximumFractionDigits: 6,
  }).format(Math.abs(value))} SOL`
}

export function formatTryWhole(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(value)
}

export function transactionAmountSol(transaction: WalletTransaction): number {
  if (typeof transaction.amountSol === 'number') return transaction.amountSol
  if (typeof transaction.amountTRY === 'number') return transaction.amountTRY / SOL_RATES.TRY
  return 0
}

export function transactionAmountTry(transaction: WalletTransaction): number {
  if (typeof transaction.amountTRY === 'number') return transaction.amountTRY
  if (typeof transaction.amountSol === 'number') return transaction.amountSol * SOL_RATES.TRY
  return 0
}

export function findCashbackForPayment(
  transactions: WalletTransaction[],
  payment: WalletTransaction,
): WalletTransaction | undefined {
  if (payment.type !== 'payment') return undefined
  return transactions.find(
    (transaction) =>
      transaction.type === 'cashback' &&
      (transaction.signature === payment.signature ||
        (transaction.merchant !== undefined &&
          transaction.merchant === payment.merchant &&
          Math.abs(
            new Date(transaction.createdAt).getTime() -
              new Date(payment.createdAt).getTime(),
          ) < 60_000)),
  )
}

export function paymentMethodLabel(transaction: WalletTransaction): string {
  if (transaction.method === 'nfc') return 'NFC payment'
  if (transaction.method === 'transfer') return 'Transfer'
  return 'QR payment'
}

export function paymentStatusLabel(transaction: WalletTransaction): string {
  if (transaction.status === 'pending') return 'Pending'
  if (transaction.status === 'failed') return 'Failed'
  return 'Confirmed'
}

export function transactionTypeLabel(transaction: WalletTransaction): string {
  if (transaction.type === 'cashback') return 'Cashback'
  if (transaction.type === 'sent') return 'Sent'
  if (transaction.type === 'received') return 'Received'
  return 'Payment'
}

export function transactionDirection(transaction: WalletTransaction): 'in' | 'out' {
  if (transaction.type === 'cashback' || transaction.type === 'received') return 'in'
  return 'out'
}

export function matchesPaymentFilter(
  transaction: WalletTransaction,
  filter: PaymentFilter,
): boolean {
  if (filter === 'all') return true
  return transaction.type === filter
}

export function transactionSearchText(transaction: WalletTransaction): string {
  return normalizeTr(
    [
      transaction.title,
      transaction.merchant ?? '',
      transaction.signature,
      transaction.method ?? '',
      transaction.status ?? '',
      transactionAmountSol(transaction).toFixed(4),
      transactionAmountTry(transaction).toFixed(2),
    ].join(' '),
  )
}

export function startOfDay(date: Date): Date {
  const next = new Date(date)
  next.setHours(0, 0, 0, 0)
  return next
}

export function endOfDay(date: Date): Date {
  const next = new Date(date)
  next.setHours(23, 59, 59, 999)
  return next
}

export function dateInputValue(date: Date): string {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatTransactionWhen(iso: string): string {
  const date = new Date(iso)
  const today = startOfDay(new Date())
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  const day = startOfDay(date)
  const time = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)

  if (day.getTime() === today.getTime()) return `Today, ${time}`
  if (day.getTime() === yesterday.getTime()) return `Yesterday, ${time}`
  const dateLabel = new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
  }).format(date)
  return `${dateLabel}, ${time}`
}

export function formatTransactionDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso))
}

export function groupTransactionsByDate(
  transactions: WalletTransaction[],
): TransactionGroup[] {
  const today = startOfDay(new Date())
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  const weekStart = new Date(today)
  weekStart.setDate(weekStart.getDate() - 6)

  const buckets: TransactionGroup[] = [
    { key: 'today', label: 'Today', transactions: [] },
    { key: 'yesterday', label: 'Yesterday', transactions: [] },
    { key: 'week', label: 'This week', transactions: [] },
    { key: 'older', label: 'Older', transactions: [] },
  ]

  transactions.forEach((transaction) => {
    const day = startOfDay(new Date(transaction.createdAt))
    if (day.getTime() === today.getTime()) {
      buckets[0].transactions.push(transaction)
      return
    }
    if (day.getTime() === yesterday.getTime()) {
      buckets[1].transactions.push(transaction)
      return
    }
    if (day.getTime() >= weekStart.getTime()) {
      buckets[2].transactions.push(transaction)
      return
    }
    buckets[3].transactions.push(transaction)
  })

  return buckets.filter((bucket) => bucket.transactions.length > 0)
}

export function explorerUrl(signature: string): string {
  return `https://explorer.solana.com/tx/${encodeURIComponent(signature)}?cluster=devnet`
}
