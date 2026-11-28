import { useMemo, useState } from 'react'
import type { LanguageOption } from '../../config/languages'
import {
  ROADMAP_LESSON_NODES,
  getRoadmapLesson,
  lessonKey,
  type RoadmapLesson,
} from '../../mock/roadmap'
import { useAppStore } from '../../store/useAppStore'
import LessonFlow from './LessonFlow'

const WIDTH = 340
const HEIGHT = 1200
const START_Y = 78
const STEP_Y = 146
const XS = [92, 248, 92, 248, 92, 248, 92, 248]

const NODE_POINTS = ROADMAP_LESSON_NODES.map((_, index) => ({
  x: XS[index % XS.length],
  y: START_Y + index * STEP_Y,
}))

const SEGMENTS = NODE_POINTS.slice(1).map((point, index) => {
  const previous = NODE_POINTS[index]
  const mid = (previous.y + point.y) / 2
  return `M ${previous.x} ${previous.y} C ${previous.x} ${mid}, ${point.x} ${mid}, ${point.x} ${point.y}`
})

const LOCKED_COLOR = '#C9CBD4'
const LEVEL_NAMES = ['Beginner', 'Intermediate', 'Advanced']
const LEVEL_COLORS = ['#22C55E', '#F59E0B', '#EF4444']

type SelectedLesson = {
  nodeId: string
  title: string
  lesson: RoadmapLesson
}

const CONFETTI = Array.from({ length: 22 }, (_, index) => ({
  left: (index * 37) % 100,
  delay: (index % 7) * 90,
  color: ['#0e7c86', '#e8a33d', '#10b981', '#f59e0b', '#38bdf8'][index % 5],
  rotate: (index * 47) % 360,
}))

type NodeGenre =
  | 'greeting'
  | 'food'
  | 'transport'
  | 'shopping'
  | 'stay'
  | 'health'
  | 'direction'
  | 'default'

type NodePalette = { light: string; mid: string; dark: string }

const GENRE_PALETTE: Record<NodeGenre, NodePalette> = {
  greeting: { light: '#e3dcff', mid: '#b9a9f5', dark: '#3b2a8f' },
  food: { light: '#ffe6cf', mid: '#ffc08a', dark: '#8a3d05' },
  transport: { light: '#d4f3e4', mid: '#8fdcb8', dark: '#0f5f3c' },
  shopping: { light: '#ffd9e6', mid: '#f5a3c0', dark: '#8a1f4a' },
  stay: { light: '#d6e9ff', mid: '#9cc8f5', dark: '#1c4a8a' },
  health: { light: '#ffd9d9', mid: '#f59a9a', dark: '#8a1f1f' },
  direction: { light: '#cfe6ff', mid: '#a9d0f5', dark: '#1f2433' },
  default: { light: '#cfe6ff', mid: '#a9d0f5', dark: '#1f2433' },
}

function resolveNodeGenre(nodeId: string, title: string): NodeGenre {
  const key = `${nodeId} ${title}`
    .toLowerCase()
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

  if (
    key.includes('selam') ||
    key.includes('konus') ||
    key.includes('greet') ||
    key.includes('conversation')
  )
    return 'greeting'
  if (
    key.includes('restoran') ||
    key.includes('yemek') ||
    key.includes('restaurant') ||
    key.includes('food')
  )
    return 'food'
  if (
    key.includes('ulasim') ||
    key.includes('seyahat') ||
    key.includes('transport') ||
    key.includes('travel')
  )
    return 'transport'
  if (key.includes('alisveris') || key.includes('shopping')) return 'shopping'
  if (
    key.includes('konaklama') ||
    key.includes('otel') ||
    key.includes('hotel') ||
    key.includes('stay')
  )
    return 'stay'
  if (
    key.includes('saglik') ||
    key.includes('acil') ||
    key.includes('health') ||
    key.includes('emergency')
  )
    return 'health'
  if (
    key.includes('yon') ||
    key.includes('harita') ||
    key.includes('direction') ||
    key.includes('map')
  )
    return 'direction'
  return 'default'
}

const NODE_ICON_PROPS = {
  width: 40,
  height: 40,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  style: { display: 'block' },
} as const

function NodeGlyph({ genre }: { genre: NodeGenre }) {
  switch (genre) {
    case 'greeting':
      return (
        <svg aria-hidden="true" {...NODE_ICON_PROPS}>
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      )
    case 'food':
      return (
        <svg aria-hidden="true" {...NODE_ICON_PROPS}>
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Z" />
          <path d="M21 15v7" />
        </svg>
      )
    case 'transport':
      return (
        <svg aria-hidden="true" {...NODE_ICON_PROPS}>
          <path d="M8 6v6" />
          <path d="M15 6v6" />
          <path d="M2 12h19.6" />
          <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H6c-1.1 0-2.1.8-2.4 1.8L2.2 12.8c-.1.4-.2.8-.2 1.2 0 .4.1.8.2 1.2L3 18h3" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="18" r="2" />
        </svg>
      )
    case 'shopping':
      return (
        <svg aria-hidden="true" {...NODE_ICON_PROPS}>
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      )
    case 'stay':
      return (
        <svg aria-hidden="true" {...NODE_ICON_PROPS}>
          <path d="M2 4v16" />
          <path d="M2 8h18a2 2 0 0 1 2 2v10" />
          <path d="M2 17h20" />
          <path d="M6 8v9" />
        </svg>
      )
    case 'health':
      return (
        <svg aria-hidden="true" {...NODE_ICON_PROPS}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
        </svg>
      )
    case 'direction':
      return (
        <svg aria-hidden="true" {...NODE_ICON_PROPS}>
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
    default:
      return (
        <svg aria-hidden="true" {...NODE_ICON_PROPS}>
          <path d="M12 7v14" />
          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
        </svg>
      )
  }
}

function LockGlyph() {
  return (
    <svg
      aria-hidden="true"
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      style={{ display: 'block' }}
    >
      <path
        d="M10.5 14V11a5.5 5.5 0 0 1 11 0v3"
        fill="none"
        stroke="#6b7088"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="6" y="13.5" width="20" height="14" rx="3.5" fill="#6b7088" />
      <circle cx="16" cy="19.5" r="1.9" fill="#ffffff" />
      <path d="M16 20.8 15.2 24h1.6L16 20.8Z" fill="#ffffff" />
    </svg>
  )
}

function MiniPyramid({ level, locked }: { level: number; locked: boolean }) {
  const filled = LEVEL_COLORS[Math.min(Math.max(level, 1), 3) - 1]
  const inactive = '#D5D7E0'
  const steps = [
    { threshold: 3, d: 'M6 0 H10 L12 4 H4 Z' },
    { threshold: 2, d: 'M4 5.5 H12 L14 9.5 H2 Z' },
    { threshold: 1, d: 'M2 11 H14 L16 15 H0 Z' },
  ]

  return (
    <svg aria-hidden="true" width={16} height={15} viewBox="0 0 16 15">
      {steps.map((step) => (
        <path
          key={step.threshold}
          d={step.d}
          fill={locked ? LOCKED_COLOR : level >= step.threshold ? filled : inactive}
        />
      ))}
    </svg>
  )
}

export default function RoadmapTab({ language }: { language: LanguageOption }) {
  const completedLessons = useAppStore((s) => s.completedLessons)
  const completeLesson = useAppStore((s) => s.completeLesson)
  const addLanguageXp = useAppStore((s) => s.addLanguageXp)
  const showBanner = useAppStore((s) => s.showBanner)

  const [selected, setSelected] = useState<SelectedLesson | null>(null)
  const [celebrate, setCelebrate] = useState(false)

  const nodes = useMemo(
    () =>
      ROADMAP_LESSON_NODES.map((node) => ({
        ...node,
        lesson: getRoadmapLesson(language.id, node.id),
        key: lessonKey(language.id, node.id),
      })),
    [language.id],
  )

  const activeNodeId = nodes.find(
    (node) => node.lesson && !completedLessons.includes(node.key),
  )?.id

  const isOpen = (index: number) => {
    const node = nodes[index]
    return completedLessons.includes(node.key) || node.id === activeNodeId
  }

  const openNode = (node: (typeof nodes)[number]) => {
    if (!node.lesson) {
      showBanner('This lesson will be added soon', 'info')
      return
    }
    if (completedLessons.includes(node.key)) {
      setSelected({ nodeId: node.id, title: node.title, lesson: node.lesson })
      return
    }
    if (node.id !== activeNodeId) {
      showBanner('Complete the previous lesson first', 'info')
      return
    }
    setSelected({ nodeId: node.id, title: node.title, lesson: node.lesson })
  }

  const handleComplete = () => {
    if (!selected) return
    completeLesson(lessonKey(language.id, selected.nodeId))
    addLanguageXp(30)
    showBanner(`“${selected.title}” completed · XP +30`, 'success')
    setSelected(null)
    setCelebrate(true)
    window.setTimeout(() => setCelebrate(false), 1500)
  }

  return (
    <div className="relative">
      <div className="relative mt-2 overflow-hidden" style={{ height: HEIGHT }}>
        <div
          aria-hidden="true"
          className="app-dot-grid pointer-events-none absolute inset-0 z-0"
          style={{
            WebkitMaskImage:
              'linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
            maskImage:
              'linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
          }}
        />

        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="none"
          fill="none"
        >
          {SEGMENTS.map((segment, index) => (
            <path
              key={index}
              d={segment}
              stroke={
                isOpen(index)
                  ? GENRE_PALETTE[
                      resolveNodeGenre(nodes[index].id, nodes[index].title)
                    ].mid
                  : '#c5cae0'
              }
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray="0.001 12"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {nodes.map((node, index) => {
          const point = NODE_POINTS[index]
          const isCompleted = completedLessons.includes(node.key)
          const isActive = node.id === activeNodeId
          const isLocked = !isCompleted && !isActive
          const level = Math.min(
            Math.max(Number((node as unknown as { level?: number }).level ?? 1), 1),
            3,
          )
          const genre = resolveNodeGenre(node.id, node.title)
          const palette = GENRE_PALETTE[genre]
          return (
            <div
              key={node.id}
              className="absolute flex w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{
                left: `${(point.x / WIDTH) * 100}%`,
                top: `${(point.y / HEIGHT) * 100}%`,
              }}
            >
              <button
                type="button"
                onClick={() => openNode(node)}
                aria-label={`${node.title} lesson`}
                className={`app-press flex items-center justify-center rounded-full bg-white ${
                  isLocked ? 'h-20 w-20' : 'h-24 w-24'
                }`}
                style={{
                  border: '1px solid rgba(255,255,255,0.9)',
                  boxShadow: '0 8px 20px rgba(80,90,160,0.18)',
                }}
              >
                {isLocked ? (
                  <span
                    className="flex h-16 w-16 items-center justify-center rounded-full"
                    style={{
                      background: 'linear-gradient(160deg, #c9cddc, #b3b8cc)',
                      lineHeight: 0,
                    }}
                  >
                    <LockGlyph />
                  </span>
                ) : (
                  <span
                    className="flex h-[78px] w-[78px] items-center justify-center rounded-full"
                    style={{
                      background: `radial-gradient(circle at 35% 30%, #ffffff, ${palette.light} 60%, ${palette.mid})`,
                      color: palette.dark,
                      lineHeight: 0,
                    }}
                  >
                    <NodeGlyph genre={genre} />
                  </span>
                )}
              </button>

              <div
                className="absolute left-1/2 flex w-[152px] -translate-x-1/2 flex-col items-center"
                style={{ top: 'calc(100% - 10px)' }}
              >
                <div
                  className="flex w-full flex-col gap-0.5 rounded-2xl bg-white px-4 py-2"
                  style={{ boxShadow: '0 6px 16px rgba(60,70,130,0.14)' }}
                >
                  <span
                    className="truncate text-[15px] leading-tight font-bold"
                    style={{ color: isLocked ? '#6b7088' : '#1b2033' }}
                  >
                    {node.title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <MiniPyramid level={level} locked={isLocked} />
                    <span className="text-[11px] font-medium" style={{ color: '#6b7088' }}>
                      {LEVEL_NAMES[level - 1]}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {selected && (
        <LessonFlow
          language={language}
          nodeId={selected.nodeId}
          nodeTitle={selected.title}
          lesson={selected.lesson}
          onClose={() => setSelected(null)}
          onComplete={handleComplete}
        />
      )}

      {celebrate && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-40 overflow-hidden">
          {CONFETTI.map((piece, index) => (
            <span
              key={index}
              className="confetti-piece absolute top-10 h-2 w-2 rounded-sm"
              style={{
                left: `${piece.left}%`,
                backgroundColor: piece.color,
                animationDelay: `${piece.delay}ms`,
                transform: `rotate(${piece.rotate}deg)`,
              }}
            />
          ))}
          <div className="absolute inset-x-0 top-1/3 text-center text-sm font-bold text-emerald-700">
            Great! Lesson completed
          </div>
        </div>
      )}
    </div>
  )
}
