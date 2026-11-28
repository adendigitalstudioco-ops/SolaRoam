import { useState } from 'react'
import { Coins, EyeOff, FileDown } from 'lucide-react'
import {
  FIAT_SYMBOLS,
  SUPPORTED_CURRENCIES,
  type FiatCurrency,
} from '../../config/rates'
import { useAppStore, type WalletTransaction } from '../../store/useAppStore'
import {
  paymentMethodLabel,
  paymentStatusLabel,
  transactionTypeLabel,
} from '../../utils/payments'
import SheetShell from '../plans/SheetShell'
import SettingsRow from './SettingsRow'
import SettingsSection from './SettingsSection'
import SettingsSubPage from './SettingsSubPage'
import SettingsToggle from './SettingsToggle'

function PhantomMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true" className={className} fill="currentColor">
      <path d="M9 402.31C9 458.15 37.71 471 67.57 471c63.17 0 110.64-57.44 138.97-102.83-3.44 10.04-5.36 20.08-5.36 29.72 0 26.51 14.55 45.4 43.26 45.4 39.43 0 81.54-36.16 103.37-75.12a60 60 0 0 0-2.3 15.67c0 18.47 9.95 30.12 30.24 30.12 63.93 0 128.25-118.5 128.25-222.13C504 111.1 464.95 40 366.95 40 194.67 40 9 260.12 9 402.31M307.6 183c0-20.09 10.73-34.15 26.42-34.15 15.32 0 26.04 14.06 26.04 34.15s-10.72 34.54-26.04 34.54c-15.7 0-26.41-14.46-26.41-34.54m81.93 0c0-20.09 10.72-34.15 26.42-34.15 15.31 0 26.03 14.06 26.03 34.15s-10.72 34.54-26.03 34.54c-15.7 0-26.42-14.46-26.42-34.54" />
    </svg>
  )
}

type ExportRange = 'month' | 'quarter' | 'all'

const EXPORT_RANGES: { id: ExportRange; label: string }[] = [
  { id: 'month', label: 'This month' },
  { id: 'quarter', label: 'Last 3 months' },
  { id: 'all', label: 'All' },
]

const CSV_HEADERS = [
  'Date',
  'Type',
  'Title',
  'Amount (SOL)',
  'Amount (TRY)',
  'Method',
  'Status',
  'Signature',
]

function rangeStart(range: ExportRange): Date | null {
  const now = new Date()
  if (range === 'month') return new Date(now.getFullYear(), now.getMonth(), 1)
  if (range === 'quarter') {
    const start = new Date(now)
    start.setMonth(start.getMonth() - 3)
    return start
  }
  return null
}

function csvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`
}

function buildCsv(transactions: WalletTransaction[]): string {
  const rows = transactions.map((transaction) => [
    new Date(transaction.createdAt).toLocaleString('en-US'),
    transactionTypeLabel(transaction),
    transaction.title,
    transaction.amountSol !== undefined ? String(transaction.amountSol) : '',
    transaction.amountTRY !== undefined ? String(transaction.amountTRY) : '',
    paymentMethodLabel(transaction),
    paymentStatusLabel(transaction),
    transaction.signature,
  ])
  return (
    '\uFEFF' +
    [CSV_HEADERS, ...rows]
      .map((row) => row.map(csvCell).join(','))
      .join('\r\n')
  )
}

type WalletSettingsProps = {
  onBack: () => void
}

export default function WalletSettings({ onBack }: WalletSettingsProps) {
  const walletConnected = useAppStore((s) => s.user.walletConnected)
  const walletAddress = useAppStore((s) => s.user.walletAddress)
  const connectWallet = useAppStore((s) => s.connectWallet)
  const currency = useAppStore((s) => s.currency)
  const setCurrency = useAppStore((s) => s.setCurrency)
  const hideBalanceByDefault = useAppStore((s) => s.hideBalanceByDefault)
  const setHideBalanceByDefault = useAppStore((s) => s.setHideBalanceByDefault)
  const transactions = useAppStore((s) => s.transactions)
  const showBanner = useAppStore((s) => s.showBanner)
  const [exportOpen, setExportOpen] = useState(false)
  const [range, setRange] = useState<ExportRange>('all')

  const handleConnect = () => {
    connectWallet()
    showBanner('Phantom connected · 7xKp...9Qm2', 'success')
  }

  const handleDownload = () => {
    const start = rangeStart(range)
    const selected = transactions
      .filter((transaction) => !start || new Date(transaction.createdAt) >= start)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    const blob = new Blob([buildCsv(selected)], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `solaroam-transactions-${range}.csv`
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    setExportOpen(false)
    showBanner('Transactions downloaded as CSV', 'success')
  }

  return (
    <SettingsSubPage title="Wallet" onBack={onBack}>
      <SettingsSection title="Phantom Connection">
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/70 bg-[#AB9FF2]/15 text-[#7C5CFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
            <PhantomMark className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[14px] font-semibold tracking-[-0.01em] text-[#1E2A4A]">
              Phantom
            </span>
            <span className="mt-0.5 block truncate text-[11px] font-medium tabular-nums text-[#8A96A8]">
              {walletConnected ? walletAddress : 'Solana Wallet'}
            </span>
          </span>
          {walletConnected ? (
            <span className="shrink-0 rounded-full border border-emerald-500/25 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
              Connected
            </span>
          ) : (
            <button
              type="button"
              onClick={handleConnect}
              className="app-press shrink-0 rounded-xl bg-[#ab9ff2] px-3 py-2 text-[11px] font-semibold text-white shadow-sm"
            >
              Connect Phantom
            </button>
          )}
        </div>
      </SettingsSection>

      <SettingsSection title="Wallet Preferences" className="mt-5">
        <SettingsRow
          icon={Coins}
          title="Currency"
          right={
            <div className="flex items-center gap-0.5 rounded-full border border-white/70 bg-white/40 p-0.5">
              {SUPPORTED_CURRENCIES.map((code: FiatCurrency) => {
                const active = currency === code
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    aria-pressed={active}
                    aria-label={`Currency ${code}`}
                    className={`rounded-full px-2 py-1 text-[10px] font-semibold tabular-nums ${
                      active ? 'bg-teal-600 text-white shadow-sm' : 'text-[#6B7789]'
                    }`}
                  >
                    {FIAT_SYMBOLS[code]} {code}
                  </button>
                )
              })}
            </div>
          }
        />
        <SettingsToggle
          icon={EyeOff}
          title="Hide Balance by Default"
          value={hideBalanceByDefault}
          onChange={setHideBalanceByDefault}
        />
        <SettingsRow
          icon={FileDown}
          title="Export Transactions"
          onClick={() => setExportOpen(true)}
        />
      </SettingsSection>

      {exportOpen ? (
        <SheetShell
          title="Export Transactions"
          description="Choose the date range to export."
          onClose={() => setExportOpen(false)}
        >
          <div className="space-y-2">
            {EXPORT_RANGES.map((option) => {
              const selected = range === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setRange(option.id)}
                  className={`app-press flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left ${
                    selected
                      ? 'border-teal-600/40 bg-teal-50/70'
                      : 'border-white/70 bg-white/45'
                  }`}
                >
                  <span className="text-[14px] font-semibold text-[#1E2A4A]">{option.label}</span>
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${
                      selected ? 'border-teal-600' : 'border-[#C9D1D9]'
                    }`}
                  >
                    {selected ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-teal-600" />
                    ) : null}
                  </span>
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={handleDownload}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-600 py-3 text-[14px] font-semibold text-white shadow-sm"
          >
            <FileDown size={16} />
            Download as CSV
          </button>
        </SheetShell>
      ) : null}
    </SettingsSubPage>
  )
}
