import { useEffect, useState } from 'react'
import { ensureWalletAddress, fetchWalletBalance } from '../services/solanaApi'
import { ArrowDownLeft, ArrowUpRight, Gift, QrCode, Wallet } from 'lucide-react'
import { RATES } from '../config/rates'
import { useAppStore } from '../store/useAppStore'
import { buildQrMatrix } from '../utils/exportCard'
import { formatSOL, formatTRY } from '../utils/format'

function WalletQr() {
  const matrix = buildQrMatrix('elif-gezgin-solana-wallet')
  return (
    <div className="mx-auto w-fit rounded-2xl bg-white p-3 shadow-lg">
      <svg viewBox="0 0 21 21" className="h-36 w-36" shapeRendering="crispEdges">
        {matrix.map((row, y) =>
          row.map((value, x) =>
            value ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#0f172a" /> : null,
          ),
        )}
      </svg>
    </div>
  )
}

export default function WalletCard() {
  const user = useAppStore((s) => s.user)
  const solBalance = useAppStore((s) => s.solBalance)
  const cashbackBalance = useAppStore((s) => s.cashbackBalance)
  const transactions = useAppStore((s) => s.transactions)
  const showBanner = useAppStore((s) => s.showBanner)
  const [showQr, setShowQr] = useState(false)
const setSolBalance = useAppStore((s) => s.setSolBalance)
    const setWalletAddress = useAppStore((s) => s.setWalletAddress)

    useEffect(() => {
      ensureWalletAddress()
        .then(async (addr) => {
          setWalletAddress(addr)
          const bal = await fetchWalletBalance(addr)
          setSolBalance(bal)
        })
        .catch(() => {})
    }, [setSolBalance, setWalletAddress])

    const address = user.walletAddress ?? '7xKp...9Qm2'
  const tlValue = solBalance / RATES.SOL

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-600 via-teal-700 to-slate-900 p-5 text-white shadow-xl">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-teal-300/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-amber-400/20 blur-2xl" />

        <div className="relative flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-white/80">
            <Wallet size={15} />
            Solana Wallet
          </span>
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold text-white/90 backdrop-blur">
            Phantom
          </span>
        </div>

        <p className="relative mt-3 font-mono text-xs text-teal-100/90">{address}</p>

        <div className="relative mt-4">
          <p className="text-[11px] font-medium text-white/65">SOL balance</p>
          <p className="mt-0.5 text-3xl font-bold tracking-tight">{formatSOL(solBalance)}</p>
          <p className="text-xs text-teal-100/80">≈ {formatTRY(tlValue)}</p>
        </div>

        <div className="relative mt-4 flex items-center justify-between rounded-2xl bg-white/10 px-3 py-2.5 backdrop-blur">
          <span className="flex items-center gap-2 text-xs font-medium text-white/85">
            <Gift size={15} className="text-amber-300" />
            Cashback balance
          </span>
          <span className="text-sm font-bold text-amber-200">{formatTRY(cashbackBalance)}</span>
        </div>

        <div className="relative mt-3 grid grid-cols-2 gap-2">
          <button
            onClick={() => showBanner('Demo: waiting for Phantom approval to send', 'info')}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-white/15 py-2.5 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-white/25"
          >
            <ArrowUpRight size={15} />
            Send
          </button>
          <button
            onClick={() => setShowQr((value) => !value)}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-2.5 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-400"
          >
            <QrCode size={15} />
            Receive
          </button>
        </div>
      </div>

      {showQr && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
          <p className="text-sm font-semibold text-slate-800">Receive payment in SOL</p>
          <p className="mt-0.5 text-xs text-slate-500">This QR belongs to the demo wallet.</p>
          <div className="mt-3">
            <WalletQr />
          </div>
          <p className="mt-2 font-mono text-[10px] text-slate-400">{address}</p>
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="text-sm font-bold text-slate-800">Transaction history</p>
          <span className="text-[10px] font-medium text-slate-400">{transactions.length} transactions</span>
        </div>
        <div className="mt-3 space-y-1">
          {transactions.slice(0, 6).map((tx) => {
            const isPayment = tx.type === 'payment'
            return (
              <div key={tx.id} className="flex items-center gap-3 rounded-xl px-1 py-2">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    isPayment ? 'bg-teal-50 text-teal-600' : 'bg-amber-50 text-amber-600'
                  }`}
                >
                  {isPayment ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-800">{tx.title}</p>
                  <p className="text-[10px] text-slate-400">
                    {new Date(tx.createdAt).toLocaleDateString('en-US', {
                      day: '2-digit',
                      month: 'short',
                    })}{' '}
                    · {tx.signature}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-xs font-bold ${
                      isPayment ? 'text-slate-700' : 'text-teal-600'
                    }`}
                  >
                    {isPayment && tx.amountSol !== undefined
                      ? `−${formatSOL(tx.amountSol)}`
                      : `+${formatTRY(tx.amountTRY ?? 0)}`}
                  </p>
                  {isPayment && tx.amountTRY !== undefined && (
                    <p className="text-[10px] text-slate-400">{formatTRY(tx.amountTRY)}</p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
