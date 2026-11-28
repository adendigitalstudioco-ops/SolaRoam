import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import Icon from './Icon'

type ExploreSheetSearch = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

type ExploreSheetProps = {
  title?: string
  description?: string
  search?: ExploreSheetSearch
  onClose: () => void
  children: ReactNode
}

export default function ExploreSheet({
  title,
  description,
  search,
  onClose,
  children,
}: ExploreSheetProps) {
  const [dragY, setDragY] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startY = useRef(0)
  const dragYRef = useRef(0)
  const closeTimer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
    },
    [],
  )

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    startY.current = event.clientY
    dragYRef.current = 0
    setDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    const next = Math.max(0, event.clientY - startY.current)
    dragYRef.current = next
    setDragY(next)
  }

  const handlePointerUp = () => {
    if (!dragging) return
    setDragging(false)
    if (dragYRef.current > 110) {
      setDragY(900)
      closeTimer.current = window.setTimeout(onClose, 220)
      return
    }
    setDragY(0)
  }

  return (
    <>
      <div
        className="absolute inset-0 z-[90] bg-slate-900/45 backdrop-blur-md"
        onClick={onClose}
        role="presentation"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-label={title ?? 'Explore panel'}
        className="offline-sheet absolute inset-x-0 bottom-0 z-[91] flex h-[68%] flex-col overflow-hidden rounded-t-[28px] border-t border-white/70 bg-white/85 shadow-[0_-18px_50px_-20px_rgba(15,23,42,0.5)] backdrop-blur-2xl"
        style={{
          transform: `translateY(${dragY}px)`,
          transition: dragging ? 'none' : 'transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      >
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="flex shrink-0 touch-none justify-center pt-2.5 pb-2"
        >
          <span className="h-1 w-9 rounded-full bg-slate-300" />
        </div>

        {title && (
          <header className="shrink-0 px-5">
            <h2 className="text-[20px] font-bold tracking-tight text-slate-800">{title}</h2>
            {description && (
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">{description}</p>
            )}
          </header>
        )}

        {search && (
          <div className="mx-4 mt-2.5 mb-3 flex shrink-0 items-center gap-2">
            <div className="flex h-11 flex-1 items-center gap-2 rounded-full border border-white/80 bg-white/90 px-4 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)]">
              <Icon name="search" size={18} className="shrink-0 text-slate-400" />
              <input
                type="text"
                value={search.value}
                onChange={(event) => search.onChange(event.target.value)}
                placeholder={search.placeholder ?? 'Search places and events'}
                aria-label="Search places and events"
                className="min-w-0 flex-1 bg-transparent text-[14px] font-medium text-slate-800 placeholder:font-normal placeholder:text-slate-400 focus:outline-none"
              />
              {search.value.length > 0 && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => search.onChange('')}
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200/80 text-slate-500"
                >
                  <Icon name="x" size={13} />
                </button>
              )}
            </div>
          </div>
        )}

        <div
          className={`flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] ${
            title || search ? '' : 'pt-2'
          }`}
        >
          {children}
        </div>
      </section>
    </>
  )
}
