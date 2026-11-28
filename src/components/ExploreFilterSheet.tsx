import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import Icon from './Icon'
import type { ExploreFilters } from '../data/explore'

type ExploreFilterSheetProps = {
  initial: ExploreFilters
  onApply: (filters: ExploreFilters) => void
  onClose: () => void
}

const ACCENT = '#0E7C86'

const DISTANCE_OPTIONS: { value: number | 'tumu'; label: string }[] = [
  { value: 1, label: '1 km' },
  { value: 5, label: '5 km' },
  { value: 10, label: '10 km' },
  { value: 'tumu', label: 'All' },
]

function FilterSwitch({
  checked,
  label,
  onChange,
}: {
  checked: boolean
  label: string
  onChange: () => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className="relative flex h-11 w-11 shrink-0 items-center justify-center"
    >
      <span
        className="relative block h-6 w-11 rounded-full transition-colors"
        style={{ backgroundColor: checked ? ACCENT : '#CBD5E1' }}
        aria-hidden="true"
      >
        <span
          className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform"
          style={{ left: 2, transform: `translateX(${checked ? 20 : 0}px)` }}
        />
      </span>
    </button>
  )
}

export default function ExploreFilterSheet({
  initial,
  onApply,
  onClose,
}: ExploreFilterSheetProps) {
  const [visible, setVisible] = useState(false)
  const [distance, setDistance] = useState<number | 'tumu'>(initial.distanceKm)
  const [freeOnly, setFreeOnly] = useState(initial.freeOnly)
  const [openOnly, setOpenOnly] = useState(initial.openOnly)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [hasDragged, setHasDragged] = useState(false)
  const draggingRef = useRef(false)
  const dragState = useRef({ startY: 0, lastY: 0, lastTime: 0, velocity: 0, pointerId: -1 })
  const closeTimerRef = useRef<number | null>(null)

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current)
    }
  }, [])

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    draggingRef.current = true
    dragState.current = {
      startY: event.clientY,
      lastY: event.clientY,
      lastTime: performance.now(),
      velocity: 0,
      pointerId: event.pointerId,
    }
    setHasDragged(true)
    setIsDragging(true)
    setIsClosing(false)
    setDragOffset(0)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || dragState.current.pointerId !== event.pointerId) return
    const now = performance.now()
    const dy = Math.max(0, event.clientY - dragState.current.startY)
    const elapsed = now - dragState.current.lastTime
    if (elapsed > 0) {
      dragState.current.velocity = (event.clientY - dragState.current.lastY) / elapsed
    }
    dragState.current.lastY = event.clientY
    dragState.current.lastTime = now
    setDragOffset(dy)
  }

  const handlePointerRelease = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    const dy = Math.max(0, event.clientY - dragState.current.startY)
    const shouldClose = dy > 100 || dragState.current.velocity > 0.5
    setIsDragging(false)
    if (shouldClose) {
      setIsClosing(true)
      if (prefersReducedMotion()) {
        onClose()
        return
      }
      closeTimerRef.current = window.setTimeout(() => {
        closeTimerRef.current = null
        onClose()
      }, 250)
      return
    }
    setDragOffset(0)
  }

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setVisible(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const resetDraft = () => {
    setDistance('tumu')
    setFreeOnly(false)
    setOpenOnly(false)
  }

  const applyDraft = () => {
    onApply({
      categories: initial.categories,
      distanceKm: distance,
      freeOnly,
      openOnly,
    })
  }

  return (
    <div className="absolute inset-0 z-[110]" role="presentation" onClick={onClose}>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.35)',
          WebkitBackdropFilter: 'blur(8px)',
          backdropFilter: 'blur(8px)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 200ms ease',
        }}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-label="Filters"
        onClick={(event) => event.stopPropagation()}
        className="absolute inset-x-0 bottom-0 flex max-h-[88%] flex-col overflow-hidden rounded-t-[28px] border-t border-white/70 shadow-[0_-18px_50px_-18px_rgba(15,23,42,0.45)]"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.96)',
          WebkitBackdropFilter: 'blur(24px)',
          backdropFilter: 'blur(24px)',
          transform: visible && !isClosing ? `translateY(${dragOffset}px)` : 'translateY(100%)',
          transition: prefersReducedMotion()
            ? 'none'
            : isDragging
              ? 'none'
              : hasDragged
                ? 'transform 250ms ease-out'
                : 'transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      >
        <div
          className="flex h-10 shrink-0 items-center justify-center"
          style={{ touchAction: 'none', cursor: isDragging ? 'grabbing' : 'grab' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerRelease}
          onPointerCancel={handlePointerRelease}
        >
          <span className="h-1 w-9 rounded-full bg-slate-300" aria-hidden="true" />
        </div>

        <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center px-4 pb-1 pt-1.5">
          <button
            type="button"
            onClick={resetDraft}
            className="app-press justify-self-start rounded-lg px-1 text-[13px] font-semibold"
            style={{ color: ACCENT, minHeight: 40 }}
          >
            Reset
          </button>
          <h2 className="text-center text-[17px] font-semibold text-slate-800">Filters</h2>
          <div aria-hidden="true" />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-1">
          <section className="mt-3">
            <h3 className="text-[15px] font-semibold text-slate-800">Distance</h3>
            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {DISTANCE_OPTIONS.map((option) => {
                const selected = distance === option.value
                return (
                  <button
                    key={String(option.value)}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setDistance(option.value)}
                    className="app-press rounded-full text-[12.5px] font-semibold transition-colors"
                    style={{
                      height: 38,
                      backgroundColor: selected ? ACCENT : '#FFFFFF',
                      border: `1px solid ${selected ? ACCENT : '#E2E8F0'}`,
                      color: selected ? '#FFFFFF' : '#1E293B',
                    }}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </section>

          <section className="mt-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5 text-[14px] font-medium text-slate-700">
                <Icon name="ticket" size={18} className="text-slate-500" />
                Free Places
              </span>
              <FilterSwitch
                checked={freeOnly}
                label="Free places"
                onChange={() => setFreeOnly((current) => !current)}
              />
            </div>

            <div className="mt-1 flex items-center justify-between">
              <span className="flex items-center gap-2.5 text-[14px] font-medium text-slate-700">
                <Icon name="clock" size={18} className="text-slate-500" />
                Open Now Only
              </span>
              <FilterSwitch
                checked={openOnly}
                label="Only open places"
                onChange={() => setOpenOnly((current) => !current)}
              />
            </div>
          </section>
        </div>

        <div className="shrink-0 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3">
          <button
            type="button"
            onClick={applyDraft}
            className="app-press flex w-full items-center justify-center rounded-2xl text-[15px] font-semibold text-white"
            style={{ height: 48, backgroundColor: ACCENT }}
          >
            Apply
          </button>
        </div>
      </section>
    </div>
  )
}
