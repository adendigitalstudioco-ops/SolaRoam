import type { ReactNode } from 'react'
import { Check, Clock, Footprints, Mountain, Pause, Play, RotateCcw, Ruler, Save, Sparkles } from 'lucide-react'

export type RouteStatus = 'idle' | 'running' | 'paused' | 'finished' | 'saved'

type RoutePanelProps = {
  status: RouteStatus
  distanceKm: number
  durationSec: number
  steps: number
  elevation: number
  discoveredPct: number
  onStart: () => void
  onSimulate: () => void
  onPause: () => void
  onResume: () => void
  onSave: () => void
  onReset: () => void
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 px-1.5 py-1.5 text-center">
      <div className="flex items-center justify-center gap-1 text-slate-400">
        {icon}
        <span className="text-[8px] font-medium uppercase tracking-wide">{label}</span>
      </div>
      <p className="mt-0.5 text-[11px] font-bold text-slate-800">{value}</p>
    </div>
  )
}

export default function RoutePanel({
  status,
  distanceKm,
  durationSec,
  steps,
  elevation,
  discoveredPct,
  onStart,
  onSimulate,
  onPause,
  onResume,
  onSave,
  onReset,
}: RoutePanelProps) {
  const idle = status === 'idle'

  return (
    <div className="absolute inset-x-3 bottom-3 z-[1050] rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur">
      {idle ? (
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400">
                Demo route
              </p>
              <p className="truncate text-sm font-bold text-slate-800">Sultanahmet → Galata</p>
            </div>
            <span className="shrink-0 rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-600">
              ~2.4 km
            </span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              onClick={onStart}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-teal-600 py-2.5 text-[11px] font-semibold text-teal-600"
            >
              <Footprints size={14} />
              Start walk
            </button>
            <button
              onClick={onSimulate}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 py-2.5 text-[11px] font-semibold text-white"
            >
              <Play size={14} />
              Simulate walk
            </button>
          </div>
        </div>
      ) : status === 'saved' ? (
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-50 text-teal-600">
              <Check size={16} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-slate-800">Route saved</p>
              <p className="text-[10px] text-slate-500">
                {distanceKm.toFixed(2)} km · {steps} steps · added to your profile
              </p>
            </div>
            <button
              onClick={onReset}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span
                className={`h-2 w-2 rounded-full ${
                  status === 'running' ? 'animate-pulse bg-teal-500' : 'bg-amber-500'
                }`}
              />
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                {status === 'finished' ? 'Route completed' : status === 'running' ? 'Walk in progress' : 'Paused'}
              </p>
            </div>
            <p className="text-[10px] font-semibold text-teal-600">
              You explored {discoveredPct}% of the city
            </p>
          </div>

          <div className="mt-2 grid grid-cols-4 gap-1.5">
            <Stat icon={<Ruler size={10} />} label="Distance" value={`${distanceKm.toFixed(2)} km`} />
            <Stat icon={<Clock size={10} />} label="Duration" value={formatDuration(durationSec)} />
            <Stat icon={<Footprints size={10} />} label="Steps" value={steps.toLocaleString('en-US')} />
            <Stat icon={<Mountain size={10} />} label="Elevation" value={`${elevation} m`} />
          </div>

          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-amber-400 transition-all duration-700"
              style={{ width: `${Math.max(3, discoveredPct * 8)}%` }}
            />
          </div>

          <div className="mt-2 flex gap-2">
            {status === 'running' && (
              <button
                onClick={onPause}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-100 py-2 text-[11px] font-semibold text-slate-600"
              >
                <Pause size={13} />
                Pause
              </button>
            )}
            {status === 'paused' && (
              <button
                onClick={onResume}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 py-2 text-[11px] font-semibold text-white"
              >
                <Play size={13} />
                Resume
              </button>
            )}
            {status === 'finished' && (
              <button
                onClick={onSave}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-teal-600 py-2 text-[11px] font-semibold text-white"
              >
                <Save size={13} />
                Save
              </button>
            )}
            <button
              onClick={onReset}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-500"
            >
              <Sparkles size={13} />
              New
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
