import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import Icon from './Icon'
import { SEARCH_CATEGORIES, type ExploreSearchCategory } from '../data/explore'

type ExploreSearchOverlayProps = {
  value: string
  onChangeQuery: (value: string) => void
  category: ExploreSearchCategory | null
  onSelectCategory: (category: ExploreSearchCategory) => void
  onClearCategory: () => void
  history: string[]
  onClearHistory: () => void
  onCommitHistory: (text: string) => void
  onClose: () => void
  results: ReactNode
  hasResults: boolean
}

export default function ExploreSearchOverlay({
  value,
  onChangeQuery,
  category,
  onSelectCategory,
  onClearCategory,
  history,
  onClearHistory,
  onCommitHistory,
  onClose,
  results,
  hasResults,
}: ExploreSearchOverlayProps) {
  const [text, setText] = useState(value)
  const [searching, setSearching] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [dragY, setDragY] = useState(0)
  const [visible, setVisible] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const startY = useRef(0)
  const deltaY = useRef(0)
  const closeTimerRef = useRef<number | null>(null)
  const closingRef = useRef(false)
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const categoryLabel = SEARCH_CATEGORIES.find((item) => item.id === category)?.label ?? null
  const showResults = searching || category !== null
  const visibleHistory = expanded ? history.slice(0, 8) : history.slice(0, 2)

  const requestClose = useCallback(() => {
    if (closingRef.current) return
    closingRef.current = true
    setVisible(false)
    if (reduceMotion) {
      onClose()
      return
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null
      onClose()
    }, 200)
  }, [onClose, reduceMotion])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setVisible(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current)
    }
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    setText(value)
  }, [value])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') requestClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [requestClose])

  const handleChange = (next: string) => {
    setText(next)
    setSearching(next.trim().length > 0)
    onChangeQuery(next)
  }

  const handleClear = () => {
    setText('')
    setSearching(false)
    onChangeQuery('')
  }

  const runHistory = (entry: string) => {
    setText(entry)
    setSearching(true)
    onChangeQuery(entry)
    onCommitHistory(entry)
  }

  const fillHistory = (entry: string) => {
    setText(entry)
  }

  const pickCategory = (id: ExploreSearchCategory) => {
    setSearching(false)
    onSelectCategory(id)
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setSearching(true)
    onChangeQuery(trimmed)
    onCommitHistory(trimmed)
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    startY.current = event.clientY
    deltaY.current = 0
    setDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    const delta = Math.min(0, event.clientY - startY.current)
    deltaY.current = delta
    setDragY(delta)
  }

  const handlePointerUp = () => {
    if (!dragging) return
    setDragging(false)
    if (deltaY.current <= -60 || deltaY.current > -6) {
      requestClose()
      return
    }
    setDragY(0)
  }

  return (
    <div className="absolute inset-0 z-[95]">
      <div
        role="presentation"
        onClick={requestClose}
        className="absolute inset-0"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.18)',
          WebkitBackdropFilter: 'blur(4px)',
          backdropFilter: 'blur(4px)',
          opacity: visible ? 1 : 0,
          transition: reduceMotion ? 'none' : 'opacity 200ms ease',
        }}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-label="Search places and events"
        className="absolute inset-x-0 top-0 flex flex-col overflow-hidden"
        style={{
          maxHeight: '75%',
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          WebkitBackdropFilter: 'blur(24px)',
          backdropFilter: 'blur(24px)',
          boxShadow: '0 18px 50px -18px rgba(15, 23, 42, 0.45)',
          opacity: visible ? 1 : 0,
          transform: `translateY(${dragY}px)`,
          transition: dragging
            ? 'none'
            : reduceMotion
              ? 'none'
              : 'opacity 200ms ease, transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      >
        <div
          className="flex shrink-0 items-center gap-2 px-4"
          style={{ paddingTop: 'var(--safe-top)', paddingBottom: 12 }}
        >
          <button
            type="button"
            aria-label="Close search"
            onClick={requestClose}
            className="app-press flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-600"
          >
            <Icon name="chevron-left" size={22} strokeWidth={2.1} />
          </button>

          <div
            className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full px-4"
            style={{ backgroundColor: '#F1F3F4' }}
          >
            <Icon name="search" size={18} className="shrink-0 text-[#3A4750]" />
            <input
              ref={inputRef}
              type="text"
              value={text}
              onChange={(event) => handleChange(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search places and events"
              aria-label="Search places and events"
              className="explore-search-input min-w-0 flex-1 bg-transparent text-[15px] font-medium text-[#3A4750] placeholder:font-normal placeholder:text-[#7C8A8B] focus:outline-none"
            />
            {text.length > 0 && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={handleClear}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black/5 text-[#3A4750]"
              >
                <Icon name="x" size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4">
          {showResults ? (
            <div>
              {category && categoryLabel && (
                <div className="mb-2 flex">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0E7C86]/10 py-1 pl-3 pr-1.5 text-[12px] font-semibold text-[#0E7C86]">
                    {categoryLabel}
                    <button
                      type="button"
                      aria-label="Remove category"
                      onClick={onClearCategory}
                      className="flex items-center justify-center text-[#0E7C86]"
                      style={{ minWidth: 40, minHeight: 40, marginTop: -10, marginBottom: -10, marginRight: -8 }}
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0E7C86]/15">
                        <Icon name="x" size={12} />
                      </span>
                    </button>
                  </span>
                </div>
              )}

              {hasResults ? (
                results
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1F3F4] text-slate-400">
                    <Icon name="search" size={24} />
                  </span>
                  <p className="mt-3 text-[14px] font-semibold text-slate-600">No results found</p>
                </div>
              )}
            </div>
          ) : (
            <>
              {history.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h2 className="text-[14px] font-semibold text-slate-800">Your Search History</h2>
                    <button
                      type="button"
                      onClick={() => setExpanded((current) => !current)}
                      className="app-press flex items-center gap-0.5 text-[13px] font-semibold text-[#0E7C86]"
                    >
                      {expanded ? 'See Less' : 'See All'}
                      <Icon name="chevron-right" size={14} strokeWidth={2.1} />
                    </button>
                  </div>

                  <div className="space-y-1">
                    {visibleHistory.map((entry) => (
                      <div
                        key={entry}
                        role="button"
                        tabIndex={0}
                        onClick={() => runHistory(entry)}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault()
                            runHistory(entry)
                          }
                        }}
                        className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors active:bg-slate-100"
                      >
                        <Icon name="clock" size={17} className="shrink-0 text-slate-400" />
                        <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-slate-700">
                          {entry}
                        </span>
                        <button
                          type="button"
                          aria-label={`Use "${entry}" in search`}
                          onClick={(event) => {
                            event.stopPropagation()
                            fillHistory(entry)
                          }}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 active:bg-slate-100"
                        >
                          <Icon name="arrow-up-left" size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {expanded && (
                    <button
                      type="button"
                      onClick={onClearHistory}
                      className="mt-2 rounded-full px-2 py-1 text-[12px] font-medium text-slate-500 active:bg-slate-100"
                    >
                      Clear history
                    </button>
                  )}
                </div>
              )}

              <div className="mt-5">
                <h2 className="text-[14px] font-semibold text-slate-800">Popular Categories</h2>
                <div className="mt-2 grid grid-cols-3 gap-2.5">
                  {SEARCH_CATEGORIES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => pickCategory(item.id)}
                      className="app-press flex flex-col items-center justify-center gap-1.5 rounded-[18px] py-3"
                      style={{ backgroundColor: '#F1F3F4' }}
                    >
                      <Icon name={item.icon} size={20} className="text-[#0E7C86]" />
                      <span className="text-[12px] font-medium text-slate-700">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex shrink-0 justify-center pb-2 pt-1">
          <div
            role="button"
            tabIndex={0}
            aria-label="Close panel"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                requestClose()
              }
            }}
            className="flex h-6 w-16 touch-none cursor-grab items-center justify-center"
          >
            <span className="h-1 w-9 rounded-full bg-slate-400/70" />
          </div>
        </div>
      </section>
    </div>
  )
}
