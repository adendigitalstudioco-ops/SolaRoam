import { useState } from 'react'
import { CheckCircle2, CloudOff, Languages, Map, RefreshCw, Ticket, WifiOff, X } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

const OFFLINE_TEXT =
  'Offline mode: your route is saved on the device and will sync when you reconnect'

export default function OfflineBadge({ isMap = false }: { isMap?: boolean }) {
  const [open, setOpen] = useState(false)
  const isOffline = useAppStore((s) => s.isOffline)
  const showBanner = useAppStore((s) => s.showBanner)

  if (!isOffline) return null

  const close = () => {
    setOpen(false)
    showBanner('Syncing...', 'info')
    window.setTimeout(() => showBanner('Synced ✓', 'success'), 2000)
  }

  const items = [
    { icon: Map, title: 'Routes and plans', desc: 'Your route and plans are stored on the device.' },
    { icon: Ticket, title: 'Downloaded Memory Cards', desc: 'Your cards open offline.' },
    { icon: Languages, title: 'Language cards', desc: 'Practice and vocabulary cards work offline.' },
  ]

  return (
    <>
      {isMap ? (
        <button
          onClick={() => setOpen(true)}
          className="absolute inset-x-0 top-0 z-30 flex items-center justify-center gap-2 bg-amber-500 px-3 py-1.5 text-[10px] font-semibold leading-tight text-white"
        >
          <WifiOff size={13} />
          {OFFLINE_TEXT}
        </button>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="absolute left-1/2 top-3 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-[10px] font-semibold text-white shadow-sm"
        >
          <WifiOff size={12} />
          Offline · waiting to sync
        </button>
      )}

      {open && (
        <div
          className="absolute inset-0 z-[2150] flex items-end justify-center bg-slate-900/60 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) close()
          }}
        >
          <div className="offline-sheet w-full rounded-t-3xl bg-white p-5 pb-7 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <CloudOff size={20} />
                </span>
                <div>
                  <h2 className="text-base font-bold text-slate-800">Offline-first</h2>
                  <p className="text-[11px] text-slate-500">Keep exploring even without a connection</p>
                </div>
              </div>
              <button
                onClick={close}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              {items.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2.5"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm">
                      <Icon size={15} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-800">{item.title}</p>
                      <p className="text-[11px] text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-3 flex items-center gap-2 rounded-2xl bg-teal-50 px-3 py-2 text-[11px] font-medium text-teal-800">
              <CheckCircle2 size={14} />
              Changes sync automatically once you're back online.
            </div>

            <button
              onClick={close}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3 text-sm font-semibold text-white shadow-sm"
            >
              <RefreshCw size={15} />
              Close and sync
            </button>
          </div>
        </div>
      )}
    </>
  )
}
