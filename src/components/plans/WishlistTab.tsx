import { useEffect, useMemo, useRef, useState } from 'react'
import { MoreHorizontal, Search } from 'lucide-react'
import Icon from '../Icon'
import ExploreInfoPopup from '../ExploreInfoPopup'
import ExploreRow from '../ExploreRow'
import Portal from '../Portal'
import { DEMO_CITY } from '../../config/demo'
import type { ExploreCategory, ExploreItem } from '../../data/explore'
import { CATEGORY_META, getExploreItems } from '../../data/explore'
import { startTime, todayISO, type PlanItem } from '../../mock/plans'
import { useAppStore } from '../../store/useAppStore'

const CATEGORY_ORDER: ExploreCategory[] = ['tarihi', 'alisveris', 'etkinlik', 'yemek']

const PLAN_CATEGORY_BY_EXPLORE: Record<ExploreItem['category'], PlanItem['category']> = {
  tarihi: 'muze',
  etkinlik: 'tur',
  alisveris: 'alisveris',
  yemek: 'yemek',
}

export default function WishlistTab() {
  const selectedCity = useAppStore((s) => s.selectedCity)
  const favorites = useAppStore((s) => s.favorites)
  const planIds = useAppStore((s) => s.planIds)
  const plans = useAppStore((s) => s.plans)
  const toggleFavorite = useAppStore((s) => s.toggleFavorite)
  const addPlanId = useAppStore((s) => s.addPlanId)
  const removePlanId = useAppStore((s) => s.removePlanId)
  const addPlan = useAppStore((s) => s.addPlan)
  const removePlan = useAppStore((s) => s.removePlan)
  const showBanner = useAppStore((s) => s.showBanner)

  const [query, setQuery] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [categories, setCategories] = useState<ExploreCategory[]>([])
  const [exiting, setExiting] = useState<string | null>(null)
  const [infoItem, setInfoItem] = useState<ExploreItem | null>(null)
  const filterRef = useRef<HTMLDivElement>(null)

  const cityId = selectedCity?.id
  const cityName = selectedCity?.name ?? DEMO_CITY

  const items = useMemo(
    () => getExploreItems(cityId, cityName),
    [cityId, cityName],
  )

  useEffect(() => {
    if (!filterOpen) return
    const handlePointerDown = (event: Event) => {
      if (!filterRef.current?.contains(event.target as Node)) {
        setFilterOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [filterOpen])

  const wishlist = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('en-US')
    return items.filter((item) => {
      if (!favorites.includes(item.id)) return false
      if (categories.length > 0 && !categories.includes(item.category)) return false
      if (!needle) return true
      return [item.name, item.address, CATEGORY_META[item.category].label].some((value) =>
        value.toLocaleLowerCase('en-US').includes(needle),
      )
    })
  }, [items, favorites, categories, query])

  const toggleCategory = (category: ExploreCategory) => {
    setCategories((current) =>
      current.includes(category)
        ? current.filter((value) => value !== category)
        : [...current, category],
    )
  }

  const handleRemoveFavorite = (item: ExploreItem) => {
    if (exiting) return
    setExiting(item.id)
    window.setTimeout(() => {
      toggleFavorite(item.id)
      setExiting(null)
    }, 200)
  }

  const togglePlan = (item: ExploreItem) => {
    const existing = plans.find((plan) => plan.placeId === item.id)
    if (planIds.includes(item.id) || existing) {
      removePlanId(item.id)
      if (existing) removePlan(existing.id)
      showBanner('Removed from plan', 'info')
      return
    }

    addPlanId(item.id)
    const plan: PlanItem = {
      id: `plan-wish-${item.id}-${Date.now()}`,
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
    showBanner('Added to plan', 'success')
  }

  return (
    <div>
      <div ref={filterRef} className="relative">
        <div className="flex items-center gap-2">
          <div className="glass glass--pill flex h-10 min-w-0 flex-1 items-center gap-2 px-3.5 transition-colors focus-within:border-teal-600/40">
            <Search size={17} className="shrink-0 text-slate-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search wishlist"
              aria-label="Search wishlist"
              className="min-w-0 flex-1 appearance-none bg-transparent text-[13.5px] font-medium text-slate-800 shadow-none outline-none placeholder:font-normal placeholder:text-slate-500 focus:outline-none focus:ring-0"
              style={{ WebkitTapHighlightColor: 'transparent', outline: 'none', boxShadow: 'none' }}
            />
          </div>
          <button
            type="button"
            aria-label="Category filters"
            aria-expanded={filterOpen}
            onClick={() => setFilterOpen((open) => !open)}
            className="glass glass--card app-press flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] text-[#0a5e66]"
          >
            <MoreHorizontal size={20} />
          </button>
        </div>

        {filterOpen && (
          <div className="absolute right-0 top-[calc(100%+0.5rem)] z-30 w-[16.75rem]">
            <div className="rounded-[20px] border border-white/80 bg-white/90 p-2.5 shadow-[0_18px_44px_-16px_rgba(15,23,42,0.5)] backdrop-blur-xl">
              <p className="px-1 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Categories
              </p>
              <div className="flex items-center justify-between gap-1">
                {CATEGORY_ORDER.map((category) => {
                  const meta = CATEGORY_META[category]
                  const active = categories.includes(category)
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleCategory(category)}
                      className={`app-press flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl px-1 py-2 transition-colors ${
                        active ? 'shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]' : 'bg-white/45'
                      }`}
                      style={
                        active
                          ? { backgroundColor: `${meta.color}1f`, color: meta.color }
                          : { color: '#64748b' }
                      }
                    >
                      <Icon name={meta.icon} size={19} />
                      <span className="text-[9.5px] font-semibold leading-none">{meta.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <span className="glass glass--card flex h-16 w-16 items-center justify-center text-rose-400">
            <Icon name="heart" size={26} />
          </span>
          <p className="mt-4 text-[14px] font-semibold text-slate-700">Nothing here yet</p>
          <p className="mt-1 max-w-[16rem] text-[12px] leading-relaxed text-slate-500">
            Your wishlist is empty. Tap the heart in Explore to add places.
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-2">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className={exiting === item.id ? 'wishlist-row-exit' : undefined}
            >
              <ExploreRow
                item={item}
                favorite={favorites.includes(item.id)}
                inPlan={
                  planIds.includes(item.id) || plans.some((plan) => plan.placeId === item.id)
                }
                onToggleFavorite={() => handleRemoveFavorite(item)}
                onAddToPlan={() => togglePlan(item)}
                onInfo={() => setInfoItem(item)}
                onOpen={() => setInfoItem(item)}
              />
            </div>
          ))}
        </div>
      )}

      {infoItem && (
        <Portal>
          <ExploreInfoPopup item={infoItem} onClose={() => setInfoItem(null)} />
        </Portal>
      )}
    </div>
  )
}
