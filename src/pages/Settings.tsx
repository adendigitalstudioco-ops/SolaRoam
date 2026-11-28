import { useNavigate } from 'react-router-dom'
import { ChevronLeft, RotateCcw, UserRound, Wallet } from 'lucide-react'
import { CHARITIES } from '../config/charities'
import { APP_NAME } from '../config/demo'
import { LEARNING_LANGUAGES } from '../config/languages'
import type { CurrencyCode } from '../config/rates'
import { useAppStore } from '../store/useAppStore'

const CURRENCIES: CurrencyCode[] = ['TRY', 'USD', 'EUR']

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (value: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative h-6 w-11 rounded-full transition-colors ${
        enabled ? 'bg-teal-600' : 'bg-slate-300'
      }`}
      aria-pressed={enabled}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
          enabled ? 'left-[22px]' : 'left-0.5'
        }`}
      />
    </button>
  )
}

export default function Settings() {
  const navigate = useNavigate()
  const user = useAppStore((s) => s.user)
  const currency = useAppStore((s) => s.currency)
  const setCurrency = useAppStore((s) => s.setCurrency)
  const notifications = useAppStore((s) => s.notifications)
  const setNotifications = useAppStore((s) => s.setNotifications)
  const defaultCharity = useAppStore((s) => s.defaultCharity)
  const setDefaultCharity = useAppStore((s) => s.setDefaultCharity)
  const selectedLanguage = useAppStore((s) => s.selectedLanguage)
  const setLanguage = useAppStore((s) => s.setLanguage)
  const isOffline = useAppStore((s) => s.isOffline)
  const setOffline = useAppStore((s) => s.setOffline)
  const connectWallet = useAppStore((s) => s.connectWallet)
  const showBanner = useAppStore((s) => s.showBanner)
  const resetOnboarding = useAppStore((s) => s.resetOnboarding)

  return (
    <section
      tabIndex={0}
      className="h-full min-h-0 w-full max-w-full overflow-x-hidden overflow-y-auto overscroll-contain pb-[calc(1rem+env(safe-area-inset-bottom))] outline-none"
    >
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate(-1)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm"
        >
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
      </div>

      <div className="mt-5 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
          <UserRound size={26} />
        </div>
        <div className="min-w-0">
          <p className="text-base font-bold text-slate-800">{user.name}</p>
          <p className="truncate text-xs text-slate-500">
            {user.walletConnected ? user.walletAddress : 'Wallet not connected'}
          </p>
        </div>
        {!user.walletConnected && (
          <button
            onClick={() => {
              connectWallet()
              showBanner('Wallet connected · 7xKp...9Qm2', 'success')
            }}
            className="ml-auto flex shrink-0 items-center gap-1.5 rounded-xl bg-[#ab9ff2] px-3 py-2 text-[11px] font-semibold text-white"
          >
            <Wallet size={14} />
            Connect
          </button>
        )}
      </div>
      <p className="mt-2 text-center text-[11px] text-slate-400">{APP_NAME} v0.1 demo</p>

      <div className="mt-5 space-y-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="mb-2 text-sm font-medium text-slate-700">Currency</p>
          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-100 p-1">
            {CURRENCIES.map((code) => (
              <button
                key={code}
                onClick={() => setCurrency(code)}
                className={`rounded-xl py-2 text-sm font-semibold transition-colors ${
                  currency === code ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <span className="text-sm font-medium text-slate-700">Notifications</span>
          <Toggle enabled={notifications} onChange={setNotifications} />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Default charity
          </label>
          <select
            value={defaultCharity}
            onChange={(e) => setDefaultCharity(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-teal-600"
          >
            {CHARITIES.map((charity) => (
              <option key={charity.id} value={charity.id}>
                {charity.name}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <label className="mb-2 block text-sm font-medium text-slate-700">Language</label>
          <select
            value={selectedLanguage}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-teal-600"
          >
            {LEARNING_LANGUAGES.map((language) => (
              <option key={language.id} value={language.id}>
                {language.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <span className="text-sm font-medium text-slate-700">Offline mode (demo)</span>
          <Toggle enabled={isOffline} onChange={setOffline} />
        </div>

        <button
          onClick={resetOnboarding}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-white py-3 text-sm font-semibold text-rose-600 shadow-sm transition-colors hover:bg-rose-50"
        >
          <RotateCcw size={16} />
          Reset onboarding
        </button>
      </div>
    </section>
  )
}
