import { useEffect, useState, type CSSProperties, type PointerEvent } from 'react'
import { triggerHaptic } from '../../utils/haptics'
import {
  RARITY_META,
  STAMP_DEFINITIONS,
  stampProgress,
  type SpendStats,
  type StampAward,
  type StampDefinition,
} from '../../config/stamps'
import { useAppStore } from '../../store/useAppStore'
import Icon from '../Icon'
import Portal from '../Portal'
import StampArt from './StampArt'

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

function formatAwardDate(iso: string) {
  const date = new Date(iso)
  const day = date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  return `${day} · ${time}`
}

function useDeviceTilt() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const frame = { current: null as number | null }
    const pendingTilt = { current: { x: 0, y: 0 } }

    const handleOrientation = (event: DeviceOrientationEvent) => {
      const beta = event.beta ?? 0
      const gamma = event.gamma ?? 0
      pendingTilt.current = {
        x: clamp((beta - 42) * 0.05, -4.5, 4.5),
        y: clamp(gamma * 0.09, -5.5, 5.5),
      }
      if (frame.current !== null) return
      frame.current = window.requestAnimationFrame(() => {
        frame.current = null
        setTilt(pendingTilt.current)
      })
    }

    window.addEventListener('deviceorientation', handleOrientation)
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation)
      if (frame.current !== null) window.cancelAnimationFrame(frame.current)
    }
  }, [])

  return tilt
}

type StampCardProps = {
  stamp: StampDefinition
  unlocked: boolean
  progress: { ratio: number; label: string }
  deviceTilt: { x: number; y: number }
  onOpen: () => void
}

function StampCard({ stamp, unlocked, progress, deviceTilt, onOpen }: StampCardProps) {
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 })
  const tiltX = deviceTilt.x + pointerTilt.x
  const tiltY = deviceTilt.y + pointerTilt.y

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    setPointerTilt({ x: -py * 7, y: px * 9 })
  }

  const style = {
    '--tilt-x': `${tiltX.toFixed(2)}deg`,
    '--tilt-y': `${tiltY.toFixed(2)}deg`,
    '--holo-x': `${(50 + tiltY * 4).toFixed(1)}%`,
    '--holo-y': `${(50 - tiltX * 4).toFixed(1)}%`,
  } as CSSProperties

  return (
    <button
      type="button"
      onClick={() => {
        triggerHaptic()
        onOpen()
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointerTilt({ x: 0, y: 0 })}
      aria-label={`${stamp.name}, ${unlocked ? 'minted' : progress.label}`}
      className={`stamp-card ${
        unlocked
          ? `stamp-card--${stamp.rarity} stamp-card--unlocked`
          : 'stamp-card--locked'
      }`}
      style={style}
    >
      <span className="stamp-card__sheen" aria-hidden="true" />
      <span className="relative z-10 flex w-full flex-col items-center">
        <StampArt stamp={stamp} size={72} unlocked={unlocked} />
        <span className="stamp-card__name">{stamp.name}</span>
        <span className="stamp-card__desc">{stamp.description}</span>
        {unlocked ? (
          <span className="stamp-mint-tag">
            <span aria-hidden="true">✦</span>
            Minted
          </span>
        ) : (
          <span className="stamp-lock">
            <span className="flex items-center gap-1">
              <Icon name="lock" size={10} />
              {progress.label}
            </span>
            <span className="stamp-progress">
              <span style={{ width: `${progress.ratio * 100}%` }} />
            </span>
          </span>
        )}
      </span>
    </button>
  )
}

type DetailSheetProps = {
  stamp: StampDefinition
  award?: StampAward
  stats: SpendStats
  onClose: () => void
}

function DetailSheet({ stamp, award, stats, onClose }: DetailSheetProps) {
  const showBanner = useAppStore((s) => s.showBanner)
  const meta = RARITY_META[stamp.rarity]
  const progress = stampProgress(stamp, stats)

  return (
    <Portal>
      <div className="absolute inset-0 z-[150] flex flex-col justify-end">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="wallet-sheet-overlay"
          style={{ zIndex: 150 }}
        />

        <section
          role="dialog"
          aria-modal="true"
          aria-label={`${stamp.name} stamp details`}
          className="wallet-sheet stamp-sheet relative flex max-h-[92%] flex-col"
          style={{ zIndex: 151 }}
        >
          <div className="flex shrink-0 justify-center pt-3 pb-1">
            <span className="h-1.5 w-11 rounded-full bg-slate-300/80" />
          </div>

          <div className="flex shrink-0 items-start justify-between gap-3 px-5 pb-1">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-600">
                Souvenir Stamp
              </p>
              <h2 className="mt-0.5 text-[20px] font-bold tracking-tight text-slate-800">
                {stamp.name}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/55 text-slate-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
            >
              <Icon name="x" size={15} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
            <div className="stamp-detail-hero">
              <span
                className="stamp-detail-hero__glow"
                style={{ background: meta.glow }}
                aria-hidden="true"
              />
              <StampArt stamp={stamp} size={140} unlocked={Boolean(award)} />
            </div>

            <div className="mt-1 flex items-center justify-center gap-2">
              <span
                className={`stamp-rarity-chip stamp-rarity-chip--${stamp.rarity}`}
              >
                {meta.label}
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                {award ? 'Minted' : 'Locked'}
              </span>
            </div>

            <p className="mt-3 text-center text-[13px] leading-relaxed text-slate-500">
              {stamp.description}
            </p>

            {award ? (
              <div className="mt-5 space-y-2">
                <div className="stamp-detail-row">
                  <span className="stamp-detail-row__icon">
                    <Icon name="clock" size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="stamp-detail-row__label">Earned on</p>
                    <p className="stamp-detail-row__value">{formatAwardDate(award.awardedAt)}</p>
                  </div>
                </div>
                <div className="stamp-detail-row">
                  <span className="stamp-detail-row__icon">
                    <Icon name="map-pin" size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="stamp-detail-row__label">Earned at</p>
                    <p className="stamp-detail-row__value">{award.placeName}, Istanbul</p>
                  </div>
                </div>
                <div className="stamp-detail-row">
                  <span className="stamp-detail-row__icon">
                    <Icon name="wallet" size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="stamp-detail-row__label">Solana transaction</p>
                    <p className="stamp-detail-row__value font-mono">{award.signature}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-white/70 bg-white/35 p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Icon name="lock" size={12} />
                    Progress
                  </span>
                  <span>{progress.label}</span>
                </div>
                <div className="stamp-progress stamp-progress--lg mt-2">
                  <span style={{ width: `${progress.ratio * 100}%` }} />
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                  Keep spending to earn this stamp. It's minted automatically once you earn it.
                </p>
              </div>
            )}

            <button
              type="button"
              disabled={!award}
              onClick={() => {
                triggerHaptic()
                showBanner('Demo: viewing NFT in Solana Explorer', 'info')
                onClose()
              }}
              className="stamp-solana-btn mt-5"
            >
              <span className="stamp-solana-btn__mark" aria-hidden="true">
                ≡
              </span>
              View on Solana
            </button>
          </div>
        </section>
      </div>
    </Portal>
  )
}

type CollectionSheetProps = {
  awards: Map<string, StampAward>
  stats: SpendStats
  onClose: () => void
  onSelect: (stampId: string) => void
}

function CollectionSheet({ awards, stats, onClose, onSelect }: CollectionSheetProps) {
  const unlockedCount = STAMP_DEFINITIONS.filter((stamp) => awards.has(stamp.id)).length

  return (
    <Portal>
      <div className="absolute inset-0 z-[140] flex flex-col justify-end">
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="wallet-sheet-overlay"
          style={{ zIndex: 140 }}
        />

        <section
          role="dialog"
          aria-modal="true"
          aria-label="My stamp collection"
          className="wallet-sheet stamp-sheet relative flex max-h-[88%] flex-col"
          style={{ zIndex: 141 }}
        >
          <div className="flex shrink-0 justify-center pt-3 pb-1">
            <span className="h-1.5 w-11 rounded-full bg-slate-300/80" />
          </div>

          <div className="flex shrink-0 items-start justify-between gap-3 px-5 pb-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-600">
                Souvenir Stamps
              </p>
              <h2 className="mt-0.5 text-[20px] font-bold tracking-tight text-slate-800">
                My Collection
              </h2>
              <p className="mt-1 text-[12px] text-slate-500">
                {unlockedCount}/{STAMP_DEFINITIONS.length} stamps minted on Solana
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/55 text-slate-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
            >
              <Icon name="x" size={15} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
            <div className="grid grid-cols-2 gap-3">
              {STAMP_DEFINITIONS.map((stamp) => {
                const award = awards.get(stamp.id)
                const progress = stampProgress(stamp, stats)
                return (
                  <button
                    key={stamp.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic()
                      onSelect(stamp.id)
                    }}
                    className={`stamp-collection-item ${
                      award ? `stamp-collection-item--${stamp.rarity}` : ''
                    }`}
                  >
                    <span className="stamp-collection-item__sheen" aria-hidden="true" />
                    <StampArt stamp={stamp} size={64} unlocked={Boolean(award)} />
                    <span className="relative z-10 mt-2 block text-[12px] font-bold text-slate-700">
                      {stamp.name}
                    </span>
                    <span className="relative z-10 mt-0.5 block text-[10px] text-slate-400">
                      {award ? RARITY_META[stamp.rarity].label : progress.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </Portal>
  )
}

export default function SouvenirStamps() {
  const stampAwards = useAppStore((s) => s.stampAwards)
  const spendStats = useAppStore((s) => s.spendStats)
  const deviceTilt = useDeviceTilt()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [collectionOpen, setCollectionOpen] = useState(false)

  const awards = new Map(stampAwards.map((award) => [award.stampId, award]))
  const unlockedCount = STAMP_DEFINITIONS.filter((stamp) => awards.has(stamp.id)).length
  const selected = selectedId
    ? STAMP_DEFINITIONS.find((stamp) => stamp.id === selectedId)
    : undefined

  return (
    <section className="relative z-10 mt-7">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-[17px] font-bold tracking-tight text-slate-800">
            Souvenir Stamps
          </h2>
          <p className="mt-0.5 text-[11px] font-medium text-slate-400">
            {unlockedCount}/{STAMP_DEFINITIONS.length} stamps · earn as you spend
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            triggerHaptic()
            setCollectionOpen(true)
          }}
          className="stamp-collection-link"
        >
          My Collection
          <Icon name="chevron-right" size={13} />
        </button>
      </div>

      <div className="stamp-scroll -mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-2">
        {STAMP_DEFINITIONS.map((stamp) => (
          <StampCard
            key={stamp.id}
            stamp={stamp}
            unlocked={awards.has(stamp.id)}
            progress={stampProgress(stamp, spendStats)}
            deviceTilt={deviceTilt}
            onOpen={() => setSelectedId(stamp.id)}
          />
        ))}
        <span className="w-1 shrink-0" aria-hidden="true" />
      </div>

      {selected && (
        <DetailSheet
          stamp={selected}
          award={awards.get(selected.id)}
          stats={spendStats}
          onClose={() => setSelectedId(null)}
        />
      )}

      {collectionOpen && (
        <CollectionSheet
          awards={awards}
          stats={spendStats}
          onClose={() => setCollectionOpen(false)}
          onSelect={(stampId) => {
            setCollectionOpen(false)
            setSelectedId(stampId)
          }}
        />
      )}
    </section>
  )
}
