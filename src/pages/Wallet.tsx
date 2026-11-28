import { useEffect, useState } from 'react'
import SouvenirStamps from '../components/wallet/SouvenirStamps'
import WalletActions from '../components/wallet/WalletActions'
import WalletBalanceCard from '../components/wallet/WalletBalanceCard'
import WalletPayments from '../components/wallet/WalletPayments'
import { fetchWalletSummary, type WalletSummary } from '../services/wallet'
import { useAppStore } from '../store/useAppStore'

export default function Wallet() {
  const solBalance = useAppStore((s) => s.solBalance)
  const [summary, setSummary] = useState<WalletSummary | null>(null)

  useEffect(() => {
    let active = true
    fetchWalletSummary().then((data) => {
      if (active) setSummary(data)
    })
    return () => {
      active = false
    }
  }, [])

  return (
    <section className="relative flex w-full min-w-0 max-w-full min-h-full flex-col overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 min-h-[100dvh] overflow-hidden"
      >
        <span className="wallet-orb wallet-orb--violet" />
        <span className="wallet-orb wallet-orb--green" />
      </div>

      <header className="relative z-10 shrink-0">
        <h1 className="app-title text-[2rem]">My Wallet</h1>
      </header>

      <WalletBalanceCard
        solBalance={summary?.solBalance ?? solBalance}
        change24hPercent={summary?.change24hPercent ?? 0}
      />

      <WalletActions />

      <SouvenirStamps />

      <WalletPayments />
    </section>
  )
}
