import { ArrowLeftRight } from 'lucide-react'
import {
  getLanguageStage,
  type LanguageOption,
  type LanguageStage,
} from '../../config/languages'

type LanguageHeaderProps = {
  language: LanguageOption
  stage: LanguageStage
  onChange: () => void
}

type LandmarkKind = 'big-ben' | 'torii' | 'eiffel' | 'sagrada'

function landmarkFor(language: LanguageOption): LandmarkKind {
  const id = language.id.toLowerCase()
  const name = language.name

  if (id === 'en' || name.startsWith('Eng')) return 'big-ben'
  if (id === 'ja' || name.startsWith('Jap')) return 'torii'
  if (id === 'fr' || name.startsWith('Fran')) return 'eiffel'
  if (id === 'es' || name.startsWith('Span')) return 'sagrada'
  return 'big-ben'
}

function LandmarkShape({ kind }: { kind: LandmarkKind }) {
  if (kind === 'torii') {
    return (
      <>
        <rect x="58" y="16" width="44" height="7" rx="3" />
        <rect x="66" y="30" width="28" height="6" rx="2" />
        <rect x="69" y="22" width="6" height="72" />
        <rect x="85" y="22" width="6" height="72" />
        <rect x="78" y="22" width="4" height="14" />
        <rect x="66" y="90" width="12" height="4" />
        <rect x="82" y="90" width="12" height="4" />
      </>
    )
  }

  if (kind === 'eiffel') {
    return (
      <>
        <path d="M80 6 72 48 64 90 76 90 80 64 84 90 96 90 88 48 80 6Z" />
        <rect x="60" y="48" width="40" height="6" rx="1" />
        <rect x="55" y="68" width="50" height="5" rx="1" />
        <rect x="50" y="88" width="16" height="5" rx="1" />
        <rect x="94" y="88" width="16" height="5" rx="1" />
        <path
          d="M68 88Q80 70 92 88"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
      </>
    )
  }

  if (kind === 'sagrada') {
    return (
      <>
        <rect x="48" y="72" width="70" height="20" rx="3" />
        <polygon points="54,74 60,34 66,74" />
        <polygon points="68,74 75,16 82,74" />
        <polygon points="84,74 91,26 98,74" />
        <polygon points="100,74 107,40 114,74" />
        <rect x="56" y="86" width="8" height="8" />
        <rect x="72" y="86" width="8" height="8" />
        <rect x="88" y="86" width="8" height="8" />
        <rect x="104" y="86" width="8" height="8" />
      </>
    )
  }

  return (
    <>
      <ellipse cx="62" cy="30" rx="15" ry="6" fillOpacity="0.45" />
      <ellipse cx="74" cy="25" rx="10" ry="5" fillOpacity="0.35" />
      <ellipse cx="118" cy="22" rx="16" ry="6" fillOpacity="0.4" />
      <ellipse cx="130" cy="28" rx="12" ry="5" fillOpacity="0.3" />
      <ellipse cx="106" cy="40" rx="12" ry="4.5" fillOpacity="0.22" />
      <rect x="66" y="58" width="30" height="34" />
      <rect x="64" y="50" width="34" height="8" rx="1" />
      <polygon points="81,10 64,50 98,50" />
      <rect x="78" y="2" width="6" height="10" />
      <rect x="70" y="88" width="22" height="4" />
      <circle cx="81" cy="38" r="6" fillOpacity="0.35" />
      <rect x="96" y="66" width="36" height="26" />
      <rect x="100" y="58" width="28" height="8" />
    </>
  )
}

function LanguageLandmark({ language }: { language: LanguageOption }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-[68%]"
      viewBox="0 0 160 100"
      preserveAspectRatio="xMaxYMax meet"
      style={{
        opacity: 0.55,
        color: '#6a5bb5',
        WebkitMaskImage: 'linear-gradient(90deg, transparent 35%, #000 75%)',
        maskImage: 'linear-gradient(90deg, transparent 35%, #000 75%)',
      }}
    >
      <g fill="currentColor">
        <LandmarkShape kind={landmarkFor(language)} />
      </g>
    </svg>
  )
}

function resolveLevel(stage: LanguageStage, label: string) {
  if (typeof stage === 'number') return Math.min(3, Math.max(0, stage))
  const match = String(label).match(/\d+/)
  if (match) return Math.min(3, Math.max(0, Number(match[0])))
  const key = `${stage} ${label}`.toLowerCase()
  if (key.includes('ileri') || key.includes('advanc') || key.includes('üst')) return 3
  if (key.includes('orta') || key.includes('inter')) return 1
  return 0
}

function pyramidHalfWidth(y: number) {
  return 15 + (y / 68) * 21
}

function pyramidPoints(y1: number, y2: number) {
  const topLeft = 36 - pyramidHalfWidth(y1)
  const topRight = 36 + pyramidHalfWidth(y1)
  const bottomRight = 36 + pyramidHalfWidth(y2)
  const bottomLeft = 36 - pyramidHalfWidth(y2)
  return `${topLeft},${y1} ${topRight},${y1} ${bottomRight},${y2} ${bottomLeft},${y2}`
}

const PYRAMID_TIERS = [
  { y1: 0, y2: 19.261, minLevel: 3, color: '#F97316' },
  { y1: 24.361, y2: 43.639, minLevel: 2, color: '#FACC15' },
  { y1: 48.739, y2: 68, minLevel: 1, color: '#22C55E' },
] as const

export default function LanguageHeader({ language, stage, onChange }: LanguageHeaderProps) {
  const isEnglish = language.cc === 'gb'
  const stageInfo = getLanguageStage(stage)
  const level = resolveLevel(stage, stageInfo.label)
  const emptyTier = 'rgba(255,255,255,0.28)'
  const photoMask =
    'linear-gradient(90deg, transparent 0%, transparent 38%, rgba(0,0,0,.6) 58%, #000 80%)'

  return (
    <header
      className="relative overflow-hidden rounded-b-[28px]"
      style={
        isEnglish
          ? { backgroundColor: '#14205a', height: 190 }
          : {
              backgroundColor: '#1e1a4a',
              height: 190,
              backgroundImage:
                'linear-gradient(90deg, #1e1a4a 0%, #2d2570 45%, rgba(45,37,112,.55) 70%, transparent 100%)',
            }
      }
    >
      {isEnglish ? (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(/lang/london-header.jpg)',
              backgroundPosition: 'right center',
              backgroundSize: 'cover',
              backgroundRepeat: 'no-repeat',
              WebkitMaskImage: photoMask,
              maskImage: photoMask,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundColor: 'rgba(30,50,140,.35)',
              WebkitMaskImage: photoMask,
              maskImage: photoMask,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #14205a 0%, #1b2f86 35%, rgba(27,47,134,.6) 55%, transparent 85%)',
            }}
          />
        </>
      ) : (
        <LanguageLandmark language={language} />
      )}

      <div className="absolute inset-x-0 top-0 bottom-[44px] z-10 flex items-center justify-between gap-2.5 pl-5 pr-9">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onChange}
            aria-label="Change language"
            className="app-press flex h-10 w-10 shrink-0 items-center justify-center rounded-full border p-0 backdrop-blur-sm"
            style={{
              color: '#ffffff',
              backgroundColor: 'rgba(255,255,255,0.14)',
              borderColor: 'rgba(255,255,255,0.24)',
              textShadow: '0 1px 8px rgba(0,0,0,.4)',
            }}
          >
            <ArrowLeftRight size={20} strokeWidth={2} />
          </button>

          <div className="flex min-w-0 flex-col justify-center">
            <h1
              className="truncate text-[22px] leading-tight font-bold tracking-[-0.02em] text-white"
              style={{ textShadow: '0 1px 8px rgba(0,0,0,.4)' }}
            >
              {language.name}
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center">
          <svg
            role="img"
            aria-label={`Level: ${stageInfo.title}`}
            width="72"
            height="68"
            viewBox="0 0 72 68"
            className="block"
          >
            {PYRAMID_TIERS.map((tier) => {
              const filled = level >= tier.minLevel
              const color = filled ? tier.color : emptyTier
              return (
                <polygon
                  key={tier.minLevel}
                  points={pyramidPoints(tier.y1, tier.y2)}
                  fill={color}
                  stroke={color}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  style={{ transition: 'fill 200ms ease, stroke 200ms ease' }}
                />
              )
            })}
          </svg>
        </div>
      </div>
    </header>
  )
}
