import { useState } from 'react'
import { Check, Lock, Sparkles, Volume2, X } from 'lucide-react'
import type { LanguageTheme } from '../config/themes'
import { ROADMAP_NODES, type RoadmapNode } from '../mock/language'
import { useAppStore } from '../store/useAppStore'
import type { Badge } from '../types'

const NODE_POINTS = [
  { x: 90, y: 40 },
  { x: 250, y: 165 },
  { x: 80, y: 285 },
  { x: 260, y: 405 },
  { x: 100, y: 525 },
  { x: 250, y: 645 },
]

const PATH = `M 90 40 C 90 90 250 115 250 165 C 250 215 80 235 80 285 C 80 335 260 355 260 405 C 260 455 100 475 100 525 C 100 575 250 595 250 645`

export function BadgeCircle({ badge, size = 64 }: { badge: Badge; size?: number }) {
  const color = badge.color ?? '#0d9488'
  return (
    <div
      className="flex items-center justify-center rounded-full p-[3px] shadow-md"
      style={{
        width: size,
        height: size,
        background: `conic-gradient(from 220deg, ${color}, #ffffffaa, ${color}, ${color}55, ${color})`,
      }}
    >
      <div
        className="flex h-full w-full items-center justify-center rounded-full bg-white"
        style={{ border: `2px solid ${color}55` }}
      >
        <span style={{ fontSize: size * 0.4 }}>{badge.icon}</span>
      </div>
    </div>
  )
}

export default function Roadmap({ theme }: { theme: LanguageTheme }) {
  const completedNodes = useAppStore((s) => s.completedNodes)
  const badges = useAppStore((s) => s.badges)
  const completeNode = useAppStore((s) => s.completeNode)
  const addBadge = useAppStore((s) => s.addBadge)
  const addLanguageXp = useAppStore((s) => s.addLanguageXp)
  const showBanner = useAppStore((s) => s.showBanner)

  const [selected, setSelected] = useState<RoadmapNode | null>(null)

  const activeNode = ROADMAP_NODES.find((node) => !completedNodes.includes(node.id))
  const lastCompletedIndex = ROADMAP_NODES.reduce(
    (last, node, index) => (completedNodes.includes(node.id) ? index : last),
    -1,
  )
  const progress =
    lastCompletedIndex < 0
      ? 0
      : Math.min(100, ((lastCompletedIndex + 1) / (ROADMAP_NODES.length - 1)) * 100)

  const finishNode = (node: RoadmapNode) => {
    completeNode(node.id)
    addBadge(node.badge)
    addLanguageXp(30)
    showBanner(`“${node.title}” completed · You earned the ${node.badge.name} badge`, 'success')
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-800">Your language roadmap</h2>
          <p className="text-xs text-slate-500">{completedNodes.length}/6 nodes completed</p>
        </div>
        <div className="flex -space-x-2">
          {badges.slice(-4).map((badge) => (
            <div key={badge.id} className="rounded-full ring-2 ring-white">
              <BadgeCircle badge={badge} size={30} />
            </div>
          ))}
        </div>
      </div>

      <div className="relative" style={{ height: 700 }}>
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 340 700"
          preserveAspectRatio="none"
          fill="none"
        >
          <path d={PATH} stroke="#e2e8f0" strokeWidth={7} strokeLinecap="round" strokeDasharray="1 13" vectorEffect="non-scaling-stroke" />
          {progress > 0 && (
            <path
              d={PATH}
              stroke={theme.primary}
              strokeWidth={7}
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={`${progress} 100`}
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>

        {ROADMAP_NODES.map((node, index) => {
          const point = NODE_POINTS[index]
          const isCompleted = completedNodes.includes(node.id)
          const isActive = activeNode?.id === node.id
          const isLocked = !isCompleted && !isActive
          return (
            <div
              key={node.id}
              className="absolute flex w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{ left: `${(point.x / 340) * 100}%`, top: `${(point.y / 700) * 100}%` }}
            >
              <button
                disabled={isLocked}
                onClick={() => setSelected(node)}
                className={`relative flex items-center justify-center rounded-full transition-transform active:scale-95 ${
                  isLocked ? 'cursor-not-allowed bg-slate-200 text-slate-400' : 'text-white shadow-lg'
                }`}
                style={{
                  width: isActive ? 64 : 56,
                  height: isActive ? 64 : 56,
                  backgroundColor: isCompleted ? '#059669' : isActive ? theme.primary : undefined,
                  boxShadow: isActive ? `0 0 0 6px ${theme.primary}22, 0 10px 24px ${theme.primary}44` : undefined,
                }}
              >
                {isActive && (
                  <span
                    className="absolute inset-0 animate-ping rounded-full opacity-30"
                    style={{ backgroundColor: theme.primary }}
                  />
                )}
                {isCompleted ? (
                  <Check size={26} strokeWidth={3} />
                ) : isLocked ? (
                  <Lock size={20} />
                ) : (
                  <span className="text-2xl">{node.emoji}</span>
                )}
                {isActive && (
                  <span
                    className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[10px] shadow"
                    style={{ color: theme.primary }}
                  >
                    <Sparkles size={12} />
                  </span>
                )}
              </button>
              <span
                className={`mt-1.5 text-center text-[11px] font-semibold leading-tight ${
                  isLocked ? 'text-slate-400' : 'text-slate-700'
                }`}
              >
                {node.title}
              </span>
            </div>
          )
        })}
      </div>

      {selected && (
        <div
          className="fixed left-1/2 top-1/2 z-[2000] flex h-[100dvh] w-full -translate-x-1/2 -translate-y-1/2 items-end justify-center overflow-hidden bg-slate-900/60 backdrop-blur-sm min-[500px]:h-[calc(100dvh-1.5rem)] min-[500px]:max-h-[844px] min-[500px]:w-[390px] min-[500px]:rounded-[2.5rem]"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null)
          }}
        >
          <div className="flex max-h-[86%] w-full max-w-[390px] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl min-[500px]:mb-3 min-[500px]:rounded-3xl">
            <div className="flex justify-center pt-2.5">
              <span className="h-1 w-10 rounded-full bg-slate-200" />
            </div>
            <div className="flex items-start justify-between px-5 pb-3 pt-2">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl text-xl"
                  style={{ backgroundColor: `${theme.primary}14` }}
                >
                  {selected.emoji}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{selected.title}</h3>
                  <p className="text-xs text-slate-500">{selected.subtitle}</p>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500"
              >
                <X size={16} />
              </button>
            </div>

            <div className="overflow-y-auto px-5">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">6 word cards</p>
                <BadgeCircle badge={selected.badge} size={34} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {selected.words.map((word) => (
                  <div key={word.it} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
                    <div className="flex items-start justify-between gap-1">
                      <p className="text-sm font-bold text-slate-800">{word.it}</p>
                      <button
                        onClick={() => showBanner(`Demo pronunciation: “${word.it}”`, 'info')}
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm"
                      >
                        <Volume2 size={13} />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[10px] italic text-slate-400">[{word.phonetic}]</p>
                    <p className="mt-1 text-xs text-slate-600">{word.tr}</p>
                  </div>
                ))}
              </div>

              {completedNodes.includes(selected.id) && (
                <div className="mt-3 flex items-center gap-2 rounded-2xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
                  <Check size={15} /> You completed this node · {selected.badge.name}
                </div>
              )}
            </div>

            <div className="px-5 pb-6 pt-4">
              <button
                disabled={completedNodes.includes(selected.id)}
                onClick={() => finishNode(selected)}
                className="w-full rounded-2xl py-3 text-sm font-semibold text-white shadow-sm disabled:bg-emerald-600 disabled:opacity-100"
                style={{ backgroundColor: theme.primary }}
              >
                {completedNodes.includes(selected.id) ? 'Completed' : 'Finish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
