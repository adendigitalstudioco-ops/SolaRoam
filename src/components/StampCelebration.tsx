import { useEffect, useState } from 'react'
import { RARITY_META, getStampDefinition } from '../config/stamps'
import { useAppStore } from '../store/useAppStore'
import { triggerHaptic } from '../utils/haptics'
import StampArt from './wallet/StampArt'

const CONFETTI_COLORS = ['#0E7C86', '#F6C453', '#F472B6', '#8B5CF6', '#34D399', '#FB923C']

const CONFETTI = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: 4 + ((index * 17) % 92),
  delay: (index % 7) * 55,
  duration: 1150 + (index % 5) * 130,
  color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
  size: 5 + (index % 4) * 2,
  rounded: index % 3 === 0,
}))

export default function StampCelebration() {
  const pendingStamps = useAppStore((s) => s.pendingStamps)
  const dismissStampAward = useAppStore((s) => s.dismissStampAward)
  const [leaving, setLeaving] = useState(false)
  const award = pendingStamps[0]

  useEffect(() => {
    if (!award) return
    setLeaving(false)
    triggerHaptic([14, 40, 22])
    const leaveTimer = window.setTimeout(() => setLeaving(true), 2600)
    const dismissTimer = window.setTimeout(() => dismissStampAward(), 3150)
    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(dismissTimer)
    }
  }, [award, dismissStampAward])

  if (!award) return null
  const stamp = getStampDefinition(award.stampId)
  if (!stamp) return null
  const meta = RARITY_META[stamp.rarity]

  return (
    <div
      className="stamp-celebration"
      role="status"
      aria-live="polite"
      aria-label={`You earned a new stamp: ${stamp.name}`}
    >
      <div className="stamp-celebration__confetti" aria-hidden="true">
        {CONFETTI.map((piece) => (
          <span
            key={piece.id}
            className="stamp-confetti"
            style={{
              left: `${piece.left}%`,
              width: piece.size,
              height: piece.rounded ? piece.size : piece.size * 1.8,
              background: piece.color,
              borderRadius: piece.rounded ? '9999px' : '2px',
              animationDelay: `${piece.delay}ms`,
              animationDuration: `${piece.duration}ms`,
            }}
          />
        ))}
      </div>

      <div className={`stamp-celebration__panel ${leaving ? 'is-leaving' : ''}`}>
        <div className="stamp-celebration__banner">
          <span className="text-[15px] font-bold tracking-tight text-white">
            You earned a new stamp!
          </span>
          <span className="text-[10px] font-medium text-white/75">
            Minted on Solana
          </span>
        </div>

        <div className="stamp-celebration__card">
          <span
            className="stamp-celebration__glow"
            style={{ background: meta.glow }}
            aria-hidden="true"
          />
          <StampArt stamp={stamp} size={86} />
          <p className="mt-2 text-[13px] font-bold text-slate-800">{stamp.name}</p>
          <span className={`stamp-rarity-chip stamp-rarity-chip--${stamp.rarity} mt-1.5`}>
            {meta.label}
          </span>
        </div>
      </div>
    </div>
  )
}
