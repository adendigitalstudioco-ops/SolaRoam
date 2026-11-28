import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ChevronRight, Circle, ListChecks, RotateCcw, X } from 'lucide-react'
import { APP_NAME } from '../config/demo'
import { useAppStore } from '../store/useAppStore'

type DemoStep = {
  id: string
  title: string
  to: string
}

const STEPS: DemoStep[] = [
  { id: 'welcome', title: 'Sign in and connect wallet', to: '/ayarlar' },
  { id: 'plans', title: 'View my plans', to: '/planlar' },
  { id: 'simulation', title: 'Simulate a walk', to: '/?simulate=1' },
  { id: 'card', title: 'Download a Memory Card', to: '/pasaport' },
  { id: 'payment', title: 'Pay with Solana at a cafe and see cashback', to: '/?pay=karakoy-firin' },
  { id: 'practice', title: 'Practice the language', to: '/dil?tab=prova' },
  { id: 'stake', title: 'Place a stake', to: '/dil?tab=iddia' },
]

export default function DemoGuide() {
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(true)

  const demoProgress = useAppStore((s) => s.demoProgress)
  const markDemoStep = useAppStore((s) => s.markDemoStep)
  const resetDemo = useAppStore((s) => s.resetDemo)
  const onboarded = useAppStore((s) => s.onboarded)
  const walletConnected = useAppStore((s) => s.user.walletConnected)
  const totalKm = useAppStore((s) => s.totalKm)
  const cashbackBalance = useAppStore((s) => s.cashbackBalance)
  const languageXp = useAppStore((s) => s.languageXp)
  const stakes = useAppStore((s) => s.stakes)

  useEffect(() => {
    const done: Record<string, boolean> = {
      welcome: walletConnected,
      plans: location.pathname === '/planlar',
      simulation: totalKm > 8.4,
      payment: cashbackBalance > 24.8,
      practice: languageXp > 0,
      stake: stakes.some((stake) => stake.status === 'active') || stakes.length > 2,
    }

    Object.entries(done).forEach(([id, value]) => {
      if (value) markDemoStep(id)
    })
  }, [
    walletConnected,
    location.pathname,
    totalKm,
    cashbackBalance,
    languageXp,
    stakes,
    markDemoStep,
  ])

  if (!open) {
    return (
      <aside className="absolute right-1 top-6 hidden min-[900px]:block min-[1100px]:right-6">
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-700 shadow-lg"
        >
          <ListChecks size={16} className="text-teal-600" />
          Demo Flow
          <span className="rounded-full bg-teal-50 px-1.5 py-0.5 text-[10px] text-teal-700">
            {demoProgress.length}/7
          </span>
        </button>
      </aside>
    )
  }

  return (
    <aside className="absolute right-1 top-6 hidden w-60 min-[900px]:block min-[1100px]:right-6 min-[1100px]:w-72">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <ListChecks size={17} />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-800">{APP_NAME}</p>
              <p className="text-[10px] text-slate-500">Demo Flow · Presenter steps</p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500"
            aria-label="Hide demo guide"
          >
            <X size={14} />
          </button>
        </div>

        <div className="px-4 pt-3">
          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500">
            <span>Progress</span>
            <span className="text-teal-600">{demoProgress.length}/7</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-amber-400 transition-all"
              style={{ width: `${(demoProgress.length / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-1 p-3">
          {STEPS.map((step, index) => {
            const done = demoProgress.includes(step.id)
            return (
              <button
                key={step.id}
                onClick={() =>
                  navigate(step.id === 'welcome' && !onboarded ? '/onboarding' : step.to)
                }
                className={`flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                  done ? 'bg-teal-50/70' : 'hover:bg-slate-50'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                    done ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {done ? '✓' : index + 1}
                </span>
                <span
                  className={`min-w-0 flex-1 text-[11px] leading-snug ${
                    done ? 'font-medium text-teal-800' : 'text-slate-600'
                  }`}
                >
                  {step.title}
                </span>
                <ChevronRight size={13} className="mt-1 shrink-0 text-slate-300" />
              </button>
            )
          })}
        </div>

        <div className="border-t border-slate-100 p-3">
          <button
            onClick={() => {
              resetDemo()
              navigate('/onboarding')
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-[11px] font-semibold text-rose-600"
          >
            <RotateCcw size={14} />
            Reset demo
          </button>
          <p className="mt-2 flex items-center justify-center gap-1 text-center text-[9px] text-slate-400">
            <Circle size={4} className="fill-slate-300 text-slate-300" />
            Steps are checked off automatically as you complete them
          </p>
        </div>
      </div>
    </aside>
  )
}
