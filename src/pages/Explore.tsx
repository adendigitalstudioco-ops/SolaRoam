import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import { LocateFixed, Navigation } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ExploreFilterSheet from '../components/ExploreFilterSheet'
import ExploreMap, { type ExploreFocus } from '../components/ExploreMap'
import ExplorePlaceCard from '../components/ExplorePlaceCard'
import ExplorePlaceSheet from '../components/ExplorePlaceSheet'
import ExploreRow from '../components/ExploreRow'
import ExploreSearchOverlay from '../components/ExploreSearchOverlay'
import Icon from '../components/Icon'
import Portal from '../components/Portal'
import { StaggerReveal } from '../components/StepTransition'
import { DEMO_CITY } from '../config/demo'
import type {
  ExploreCategory,
  ExploreFilters,
  ExploreItem,
  ExploreSearchCategory,
} from '../data/explore'
import {
  applyFilters,
  CATEGORY_META,
  distanceKm,
  FILTER_CATEGORIES,
  getCityCenter,
  getExploreItems,
  isDefaultExploreFilters,
} from '../data/explore'
import { startTime, todayISO, type PlanItem } from '../mock/plans'
import { useAppStore } from '../store/useAppStore'
import { normalizeTr } from '../utils/text'

type Panel = 'none' | 'search' | 'filters'

const PLAN_CATEGORY_BY_EXPLORE: Record<ExploreItem['category'], PlanItem['category']> = {
  tarihi: 'muze',
  etkinlik: 'tur',
  alisveris: 'alisveris',
  yemek: 'yemek',
}

const HISTORY_LIMIT = 8

function historyKey(cityId: string | undefined) {
  return `gezgin-search-history-${cityId ?? 'default'}`
}

function defaultHistory(cityId: string | undefined, cityName: string): string[] {
  if (cityId === 'canakkale') return ['Canakkale Clock Tower', 'Troy Ancient City']
  return [`${cityName} Clock Tower`, `${cityName} Archaeology Museum`]
}

function loadHistory(cityId: string | undefined, cityName: string): string[] {
  try {
    const raw = window.localStorage.getItem(historyKey(cityId))
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        return parsed.filter((entry): entry is string => typeof entry === 'string').slice(0, HISTORY_LIMIT)
      }
    }
  } catch {
    return defaultHistory(cityId, cityName)
  }
  return defaultHistory(cityId, cityName)
}

function saveHistory(cityId: string | undefined, entries: string[]) {
  try {
    window.localStorage.setItem(historyKey(cityId), JSON.stringify(entries))
  } catch {
    return
  }
}

export default function Explore() {
  const selectedCity = useAppStore((s) => s.selectedCity)
  const favorites = useAppStore((s) => s.favorites)
  const planIds = useAppStore((s) => s.planIds)
  const plans = useAppStore((s) => s.plans)
  const toggleFavorite = useAppStore((s) => s.toggleFavorite)
  const addPlanId = useAppStore((s) => s.addPlanId)
  const removePlanId = useAppStore((s) => s.removePlanId)
  const addPlan = useAppStore((s) => s.addPlan)
  const removePlan = useAppStore((s) => s.removePlan)
  const setDraftPlace = useAppStore((s) => s.setDraftPlace)
  const navigate = useNavigate()
  const exploreFilters = useAppStore((s) => s.exploreFilters)
  const setExploreFilters = useAppStore((s) => s.setExploreFilters)
  const skippedSetup = useAppStore((s) => s.skippedSetup)

  const [panel, setPanel] = useState<Panel>('none')
  const [query, setQuery] = useState('')
  const [searchCategory, setSearchCategory] = useState<ExploreSearchCategory | null>(null)
  const [marketItem, setMarketItem] = useState<ExploreItem | null>(null)
  const [infoItem, setInfoItem] = useState<ExploreItem | null>(null)
  const [focus, setFocus] = useState<ExploreFocus | null>(null)
  const [history, setHistory] = useState<string[]>([])
  const [chipDragging, setChipDragging] = useState(false)
  const [chipFade, setChipFade] = useState({ left: false, right: false })
  const [cardHeight, setCardHeight] = useState(0)
  const chipScrollRef = useRef<HTMLDivElement | null>(null)
  const chipDragRef = useRef({ down: false, startX: 0, startLeft: 0, moved: false })

  const cityId = selectedCity?.id
  const cityName = selectedCity?.name ?? DEMO_CITY

  const items = useMemo(() => getExploreItems(cityId, cityName), [cityId, cityName])
  const center = useMemo(() => getCityCenter(cityId), [cityId])

  useEffect(() => {
    setHistory(loadHistory(cityId, cityName))
  }, [cityId, cityName])

  const addHistory = useCallback(
    (raw: string) => {
      const text = raw.trim()
      if (!text) return
      setHistory((current) => {
        const next = [text, ...current.filter((entry) => entry !== text)].slice(0, HISTORY_LIMIT)
        saveHistory(cityId, next)
        return next
      })
    },
    [cityId],
  )

  const clearHistory = useCallback(() => {
    setHistory([])
    saveHistory(cityId, [])
  }, [cityId])

  const filteredItems = useMemo(
    () => applyFilters(items, { ...exploreFilters, origin: center }),
    [items, exploreFilters, center],
  )

  const filtersActive = useMemo(
    () => !isDefaultExploreFilters(exploreFilters),
    [exploreFilters],
  )

  const toggleCategory = useCallback(
    (category: ExploreCategory | 'tumu') => {
      if (category === 'tumu') {
        setExploreFilters({ ...exploreFilters, categories: [] })
        return
      }
      const next = exploreFilters.categories.includes(category)
        ? exploreFilters.categories.filter((entry) => entry !== category)
        : [...exploreFilters.categories, category]
      setExploreFilters({ ...exploreFilters, categories: next })
    },
    [exploreFilters, setExploreFilters],
  )

  const updateChipFade = useCallback(() => {
    const element = chipScrollRef.current
    if (!element) return
    const maxLeft = element.scrollWidth - element.clientWidth
    const left = element.scrollLeft > 2
    const right = maxLeft - element.scrollLeft > 2
    setChipFade((previous) =>
      previous.left === left && previous.right === right ? previous : { left, right },
    )
  }, [])

  const handleChipMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    const element = chipScrollRef.current
    if (!element || event.button !== 0 || element.scrollWidth <= element.clientWidth) return
    chipDragRef.current = {
      down: true,
      startX: event.clientX,
      startLeft: element.scrollLeft,
      moved: false,
    }
    setChipDragging(true)
  }

  const handleChipMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = chipScrollRef.current
    const state = chipDragRef.current
    if (!element || !state.down) return
    const delta = event.clientX - state.startX
    if (!state.moved && Math.abs(delta) > 5) state.moved = true
    if (!state.moved) return
    event.preventDefault()
    element.scrollLeft = state.startLeft - delta
  }

  const endChipDrag = () => {
    if (!chipDragRef.current.down) return
    chipDragRef.current.down = false
    setChipDragging(false)
  }

  const handleChipClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!chipDragRef.current.moved) return
    event.preventDefault()
    event.stopPropagation()
    chipDragRef.current.moved = false
  }

  useEffect(() => {
    const element = chipScrollRef.current
    if (!element) return
    const handleWheel = (event: WheelEvent) => {
      if (!event.shiftKey || element.scrollWidth <= element.clientWidth) return
      event.preventDefault()
      element.scrollLeft += event.deltaY + event.deltaX
    }
    element.addEventListener('wheel', handleWheel, { passive: false })
    updateChipFade()
    return () => element.removeEventListener('wheel', handleWheel)
  }, [updateChipFade])

  const locateMe = () => {
    setInfoItem(null)
    setMarketItem(null)
    setFocus({ lat: center.lat, lng: center.lng, token: Date.now() })
  }

  const navigateToTarget = () => {
    const target = infoItem ?? marketItem ?? center
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${target.lat},${target.lng}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  const handleCardHeight = useCallback((height: number) => setCardHeight(height), [])

  const searchResults = useMemo(() => {
    let list = applyFilters(items, { ...exploreFilters, origin: center })

    if (searchCategory === 'tarihi') {
      list = list.filter((item) => item.category === 'tarihi')
    } else if (searchCategory === 'etkinlik') {
      list = list.filter((item) => item.category === 'etkinlik')
    } else if (searchCategory === 'kesfet') {
      list = [...list].sort((a, b) => distanceKm(center, a) - distanceKm(center, b))
    } else if (searchCategory) {
      list = list.filter(
        (item) => item.category === 'tarihi' && item.subcategory === searchCategory,
      )
    }

    const needle = normalizeTr(query.trim())
    if (needle.length > 0) {
      list = list.filter((item) =>
        [item.name, item.address, CATEGORY_META[item.category].label].some((value) =>
          normalizeTr(value).includes(needle),
        ),
      )
    }

    return list
  }, [items, center, exploreFilters, searchCategory, query])

  const closeSearch = useCallback(() => {
    setPanel('none')
    setQuery('')
    setSearchCategory(null)
    setMarketItem(null)
  }, [])

  const openSearch = () => {
    setPanel('search')
    setQuery('')
    setSearchCategory(null)
    setMarketItem(null)
    setInfoItem(null)
    setFocus(null)
  }

  const toggleFilters = () => {
    if (panel === 'filters') {
      setPanel('none')
      return
    }
    setPanel('filters')
    setMarketItem(null)
    setInfoItem(null)
    setFocus(null)
  }

  const applyFilterDraft = useCallback(
    (next: ExploreFilters) => {
      setExploreFilters(next)
      setPanel('none')
    },
    [setExploreFilters],
  )

  const focusOnItem = useCallback((item: ExploreItem) => {
    setFocus({ lat: item.lat, lng: item.lng, token: Date.now(), id: item.id })
  }, [])

  const openItem = useCallback(
    (item: ExploreItem) => {
      if (item.category === 'alisveris' || item.category === 'yemek') {
        setInfoItem(null)
        setMarketItem(item)
        focusOnItem(item)
        return
      }
      setMarketItem(null)
      focusOnItem(item)
      setInfoItem(item)
    },
    [focusOnItem],
  )

  const closeInfo = useCallback(() => {
    setInfoItem(null)
    setFocus(null)
  }, [])

  const selectFromSearch = useCallback(
    (item: ExploreItem) => {
      addHistory(item.name)
      setPanel('none')
      setQuery('')
      setSearchCategory(null)
      setMarketItem(null)
      setInfoItem(null)
      focusOnItem(item)
      if (item.category === 'alisveris' || item.category === 'yemek') {
        setMarketItem(item)
      } else {
        setInfoItem(item)
      }
    },
    [addHistory, focusOnItem],
  )

  const openItemFromSearch = useCallback(
    (item: ExploreItem) => {
      setPanel('none')
      setQuery('')
      setSearchCategory(null)
      openItem(item)
    },
    [openItem],
  )

  const togglePlan = (item: ExploreItem) => {
    const existing = plans.find((plan) => plan.placeId === item.id)
    if (planIds.includes(item.id) || existing) {
      removePlanId(item.id)
      if (existing) removePlan(existing.id)
      return
    }

    if (item.category !== 'etkinlik') {
      setDraftPlace({ name: item.name, location: item.address })
      navigate('/planlar')
      return
    }

    addPlanId(item.id)
    const plan: PlanItem = {
      id: `plan-explore-${item.id}-${Date.now()}`,
      date: todayISO(),
      time: startTime(item.time),
      title: item.name,
      placeName: item.address,
      category: PLAN_CATEGORY_BY_EXPLORE[item.category],
      reminder: true,
      placeId: item.id,
      lat: item.lat,
      lng: item.lng,
    }
    addPlan(plan)
  }

  const renderRows = (list: ExploreItem[]) => (
    <div className="space-y-2">
      {list.map((item) => (
        <ExploreRow
          key={item.id}
          item={item}
          favorite={favorites.includes(item.id)}
          inPlan={planIds.includes(item.id) || plans.some((plan) => plan.placeId === item.id)}
          onToggleFavorite={() => toggleFavorite(item.id)}
          onAddToPlan={() => togglePlan(item)}
          onInfo={() => openItemFromSearch(item)}
          onOpen={() => selectFromSearch(item)}
        />
      ))}
    </div>
  )

  const mapLocked = panel !== 'none' || marketItem !== null || infoItem !== null

  const mapPlanIds = useMemo(() => {
    const ids = new Set(planIds)
    plans.forEach((plan) => {
      if (plan.placeId) ids.add(plan.placeId)
    })
    return Array.from(ids)
  }, [planIds, plans])

  const glassStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.62)',
    WebkitBackdropFilter: 'blur(16px) saturate(160%)',
    backdropFilter: 'blur(16px) saturate(160%)',
    border: '1px solid rgba(255, 255, 255, 0.75)',
    boxShadow:
      '0 4px 18px rgba(20, 40, 60, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
  } as const

  const glassOutlineStyle = {
    ...glassStyle,
    border: '1px solid transparent',
  } as const

  const controlsBottom = marketItem
    ? 'calc(68% + 12px)'
    : infoItem
      ? `calc(var(--bottom-nav-height) + 12px + ${cardHeight}px + 12px)`
      : 'calc(var(--bottom-nav-height) + 12px)'

  return (
    <StaggerReveal className="relative h-full overflow-hidden" startDelay={0} reveal={false}>
      <div className="absolute inset-0">
        {skippedSetup ? (
          <div aria-hidden="true" className="h-full w-full bg-slate-100" />
        ) : (
          <ExploreMap
            items={filteredItems}
            center={center}
            focus={focus}
            locked={mapLocked}
            favoriteIds={favorites}
            planIds={mapPlanIds}
            onSelect={openItem}
          />
        )}
      </div>

      <div
        className={`pointer-events-none absolute inset-x-0 z-30 flex flex-col gap-2 ${skippedSetup ? 'opacity-50' : ''}`}
        style={{ top: 'var(--safe-top)' }}
      >
        <div
          className={`flex items-center ${skippedSetup ? 'pointer-events-none' : 'pointer-events-auto'}`}
          style={{ paddingLeft: 14, paddingRight: 14, gap: 10 }}
        >
          <button
            type="button"
            aria-label="Search places and events"
            disabled={skippedSetup}
            onClick={openSearch}
            className={`explore-glass-ring explore-search-trigger app-press flex min-w-0 flex-1 items-center text-left ${
              skippedSetup ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
            style={{ ...glassOutlineStyle, height: 44, borderRadius: 22, paddingLeft: 16, paddingRight: 16, gap: 10 }}
          >
            <Icon name="search" size={18} className="shrink-0 text-[#3A4750]" />
            <span className="min-w-0 flex-1 truncate text-[15px] font-medium text-[#3A4750]">
              Search places and events
            </span>
          </button>

          <button
            type="button"
            aria-label="Filters"
            aria-expanded={panel === 'filters'}
            disabled={skippedSetup}
            onClick={toggleFilters}
            className={`explore-glass-ring app-press relative flex shrink-0 items-center justify-center text-[#3A4750] ${
              skippedSetup ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
            style={{ ...glassOutlineStyle, width: 44, height: 44, borderRadius: 14 }}
          >
            <Icon name="sliders" size={18} />
            {filtersActive && (
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full"
                style={{ backgroundColor: '#0E7C86', boxShadow: '0 0 0 2px rgba(255,255,255,0.85)' }}
              />
            )}
          </button>
        </div>

        <div
          className={`flex items-center ${skippedSetup ? 'pointer-events-none' : 'pointer-events-auto'}`}
          style={{ paddingLeft: 14, paddingRight: 14, gap: 8 }}
        >
          <div
            ref={chipScrollRef}
            className="explore-chip-scroll flex min-w-0 flex-1 items-center gap-2 overflow-x-auto"
            onScroll={updateChipFade}
            onMouseDown={handleChipMouseDown}
            onMouseMove={handleChipMouseMove}
            onMouseUp={endChipDrag}
            onMouseLeave={endChipDrag}
            onClickCapture={handleChipClickCapture}
            style={{
              cursor: chipDragging ? 'grabbing' : 'grab',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              touchAction: 'pan-x',
              ...(chipFade.left || chipFade.right
                ? {
                    WebkitMaskImage: `linear-gradient(to right,${
                      chipFade.left ? 'transparent 0, black 18px' : 'black 0'
                    },${chipFade.right ? 'black calc(100% - 18px), transparent 100%' : 'black 100%'})`,
                    maskImage: `linear-gradient(to right,${
                      chipFade.left ? 'transparent 0, black 18px' : 'black 0'
                    },${chipFade.right ? 'black calc(100% - 18px), transparent 100%' : 'black 100%'})`,
                  }
                : {}),
            }}
          >
            <button
              type="button"
              aria-pressed={exploreFilters.categories.length === 0}
              disabled={skippedSetup}
              onClick={() => toggleCategory('tumu')}
              className={`app-press inline-flex shrink-0 items-center whitespace-nowrap rounded-full text-[12.5px] font-semibold ${
                exploreFilters.categories.length === 0 ? 'teal-glass relative' : ''
              } ${skippedSetup ? 'pointer-events-none' : ''}`}
              style={{
                height: 34,
                paddingLeft: 12,
                paddingRight: 12,
                gap: 6,
                backgroundColor:
                  exploreFilters.categories.length === 0 ? '#0F7C80' : 'rgba(255,255,255,0.62)',
                border: `1px solid ${
                  exploreFilters.categories.length === 0 ? '#0F7C80' : 'rgba(255,255,255,0.75)'
                }`,
                color: exploreFilters.categories.length === 0 ? '#FFFFFF' : '#1E2A44',
                boxShadow: '0 2px 8px rgba(20,40,60,0.08)',
              }}
            >
              <Icon
                name="compass"
                size={15}
                className={exploreFilters.categories.length === 0 ? 'text-white' : 'text-[#1E2A44]'}
              />
              All
            </button>

            {FILTER_CATEGORIES.map((category) => {
              const selected = exploreFilters.categories.includes(category.id)
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={selected}
                  disabled={skippedSetup}
                  onClick={() => toggleCategory(category.id)}
                  className={`app-press inline-flex shrink-0 items-center whitespace-nowrap rounded-full text-[12.5px] font-semibold ${
                    selected ? 'teal-glass relative' : ''
                  } ${skippedSetup ? 'pointer-events-none' : ''}`}
                  style={{
                    height: 34,
                    paddingLeft: 12,
                    paddingRight: 12,
                    gap: 6,
                    backgroundColor: selected ? '#0F7C80' : 'rgba(255,255,255,0.62)',
                    border: `1px solid ${selected ? '#0F7C80' : 'rgba(255,255,255,0.75)'}`,
                    color: selected ? '#FFFFFF' : '#1E2A44',
                    boxShadow: '0 2px 8px rgba(20,40,60,0.08)',
                  }}
                >
                  <Icon
                    name={category.icon}
                    size={15}
                    className={selected ? 'text-white' : 'text-[#1E2A44]'}
                  />
                  {category.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute right-3 z-[94] flex flex-col gap-3"
        style={{ bottom: controlsBottom, transition: 'bottom 200ms ease' }}
      >
        <button
          type="button"
          onClick={locateMe}
          disabled={skippedSetup}
          aria-label="Show my location"
          className={`app-press flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1E2A44] shadow-[0_4px_14px_rgba(20,40,60,0.22)] ${
            skippedSetup ? 'pointer-events-none opacity-50' : 'pointer-events-auto'
          }`}
        >
          <LocateFixed size={20} strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={navigateToTarget}
          disabled={skippedSetup}
          aria-label="Directions"
          className={`app-press flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1E2A44] shadow-[0_4px_14px_rgba(20,40,60,0.22)] ${
            skippedSetup ? 'pointer-events-none opacity-50' : 'pointer-events-auto'
          }`}
        >
          <Navigation size={20} strokeWidth={2} />
        </button>
      </div>

      {!skippedSetup && filteredItems.length === 0 && panel === 'none' && !marketItem && !infoItem && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-[22] -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-2 text-[12.5px] font-semibold text-slate-700"
          style={glassStyle}
          role="status"
        >
          No places match these filters
        </div>
      )}

      <Portal>
        {panel === 'search' && (
          <ExploreSearchOverlay
            value={query}
            onChangeQuery={setQuery}
            category={searchCategory}
            onSelectCategory={setSearchCategory}
            onClearCategory={() => setSearchCategory(null)}
            history={history}
            onClearHistory={clearHistory}
            onCommitHistory={addHistory}
            onClose={closeSearch}
            results={renderRows(searchResults)}
            hasResults={searchResults.length > 0}
          />
        )}

        {panel === 'filters' && (
          <ExploreFilterSheet
            initial={exploreFilters}
            onApply={applyFilterDraft}
            onClose={() => setPanel('none')}
          />
        )}

        {marketItem && (
          <div className="absolute inset-0 z-[98]">
            <ExplorePlaceSheet item={marketItem} onClose={() => setMarketItem(null)} />
          </div>
        )}

        {infoItem && (
          <ExplorePlaceCard
            item={infoItem}
            center={center}
            favorite={favorites.includes(infoItem.id)}
            onToggleFavorite={() => toggleFavorite(infoItem.id)}
            onClose={closeInfo}
            onHeightChange={handleCardHeight}
          />
        )}
      </Portal>
    </StaggerReveal>
  )
}
