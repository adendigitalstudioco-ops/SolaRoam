import { useEffect, useRef, useState, type PointerEvent } from 'react'
import Icon from './Icon'
import type { ExploreItem } from '../data/explore'
import { CATEGORY_META, distanceKm, subtypeLabel } from '../data/explore'

type ExplorePlaceCardProps = {
  item: ExploreItem
  center: { lat: number; lng: number }
  favorite: boolean
  onToggleFavorite: () => void
  onClose: () => void
  onHeightChange?: (height: number) => void
}

const ACCENT = '#0E7C86'

function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`
  return `${km.toFixed(1)} km`
}

function formatReviewCount(count: number): string {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`
  return count.toLocaleString('en-US')
}

export default function ExplorePlaceCard({
  item,
  center,
  favorite,
  onToggleFavorite,
  onClose,
  onHeightChange,
}: ExplorePlaceCardProps) {
  const meta = CATEGORY_META[item.category]
  const [dragY, setDragY] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startY = useRef(0)
  const dragYRef = useRef(0)
  const articleRef = useRef<HTMLElement | null>(null)
  const closeTimer = useRef<number | null>(null)

  useEffect(() => {
    const element = articleRef.current
    if (!element || !onHeightChange) return
    const observer = new ResizeObserver(() => onHeightChange(element.offsetHeight))
    observer.observe(element)
    onHeightChange(element.offsetHeight)
    return () => observer.disconnect()
  }, [onHeightChange])

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
    },
    [],
  )

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    const target = event.target as HTMLElement
    if (target.closest('a,button')) return
    startY.current = event.clientY
    dragYRef.current = 0
    setDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!dragging) return
    const next = Math.max(0, event.clientY - startY.current)
    dragYRef.current = next
    setDragY(next)
  }

  const handlePointerUp = () => {
    if (!dragging) return
    setDragging(false)
    if (dragYRef.current > 90) {
      setDragY(700)
      closeTimer.current = window.setTimeout(onClose, 220)
      return
    }
    setDragY(0)
  }

  const rating = item.rating !== undefined ? item.rating.toFixed(1) : '—'
  const reviewCount = formatReviewCount(item.reviewCount ?? 0)
  const distance = formatDistance(distanceKm(center, item))
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lng}`

  return (
    <article
      ref={articleRef}
      role="dialog"
      aria-label={item.name}
      className="offline-sheet absolute inset-x-3 z-[96] overflow-hidden rounded-[24px] bg-white shadow-[0_22px_55px_-18px_rgba(15,23,42,0.55)]"
      style={{
        bottom: 'calc(var(--bottom-nav-height) + 12px)',
        transform: `translateY(${dragY}px)`,
        transition: dragging ? 'none' : 'transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        touchAction: 'none',
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div
        className="relative h-[118px] w-full overflow-hidden"
        style={
          item.image
            ? undefined
            : {
                background: `linear-gradient(135deg, ${meta.color}30, ${meta.color}10 62%, #FFFFFF)`,
              }
        }
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            draggable={false}
            className="h-full w-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center"
            style={{ color: meta.color, opacity: 0.3 }}
          >
            <Icon name={meta.icon} size={78} strokeWidth={1.4} />
          </span>
        )}

        <span
          aria-hidden="true"
          className="absolute left-1/2 top-2.5 h-1 w-9 -translate-x-1/2 rounded-full bg-slate-300/90"
        />
      </div>

      <div className="p-3.5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="min-w-0 flex-1 text-[20px] font-bold leading-tight tracking-tight text-slate-800">
            {item.name}
          </h2>
          <button
            type="button"
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
            aria-pressed={favorite}
            onClick={onToggleFavorite}
            className="app-press flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-slate-100"
            style={{ color: favorite ? ACCENT : '#64748B' }}
          >
            <Icon
              name="bookmark"
              size={20}
              strokeWidth={2}
              className={favorite ? 'fill-current' : undefined}
            />
          </button>
        </div>

        <div className="mt-1 flex items-center gap-1.5 text-[13px] font-medium text-slate-500">
          <Icon name={meta.icon} size={14} className="shrink-0" />
          <span style={{ color: meta.color }}>{subtypeLabel(item)}</span>
          <span aria-hidden="true">·</span>
          <span className="shrink-0">{distance}</span>
        </div>

        <div className="mt-1.5 flex items-center gap-1.5">
          <Icon
            name="star"
            size={15}
            strokeWidth={1.8}
            className="fill-current text-amber-500"
          />
          <span className="text-[14px] font-bold text-slate-800">{rating}</span>
          <span className="text-[12.5px] font-medium text-slate-400">
            ({reviewCount} reviews)
          </span>
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="app-press mt-3 flex w-full items-center justify-center gap-2 rounded-2xl text-[15px] font-semibold text-white"
          style={{ height: 44, backgroundColor: ACCENT }}
        >
          <Icon name="navigation" size={18} strokeWidth={2.1} />
          Get Directions
        </a>
      </div>
    </article>
  )
}
