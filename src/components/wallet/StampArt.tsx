import type { CSSProperties } from 'react'
import type { StampDefinition } from '../../config/stamps'
import { RARITY_META } from '../../config/stamps'
import Icon from '../Icon'

type StampArtProps = {
  stamp: StampDefinition
  size?: number
  unlocked?: boolean
  className?: string
  style?: CSSProperties
}

export default function StampArt({
  stamp,
  size = 76,
  unlocked = true,
  className,
  style,
}: StampArtProps) {
  const meta = RARITY_META[stamp.rarity]
  const iconSize = Math.round(size * 0.34)
  const vars = {
    '--stamp-c1': meta.c1,
    '--stamp-c2': meta.c2,
    '--stamp-glow': meta.glow,
    '--stamp-face1': meta.face1,
    '--stamp-face2': meta.face2,
    '--stamp-ink': meta.ink,
  } as CSSProperties

  return (
    <span
      className={`stamp-art ${unlocked ? '' : 'stamp-art--locked'} ${className ?? ''}`}
      style={{ width: size, height: size, ...vars, ...style }}
      aria-hidden="true"
    >
      <span className="stamp-art__halo" />
      <span className="stamp-art__ring" />
      <span className="stamp-art__face">
        <span className="stamp-art__holo" />
        {unlocked ? (
          <Icon name={stamp.icon} size={iconSize} strokeWidth={1.9} />
        ) : (
          <Icon name="lock" size={iconSize} strokeWidth={2.1} />
        )}
      </span>
    </span>
  )
}
