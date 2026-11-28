import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import {
  Bell,
  BellOff,
  CalendarDays,
  Landmark,
  MapPin,
  Plane,
  Plus,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
} from 'lucide-react'
import {
  dayLabel,
  type PlanCategory,
  type PlanItem,
} from '../../mock/plans'
import { useAppStore } from '../../store/useAppStore'
import PlanAddSheet from './PlanAddSheet'
import SheetShell from './SheetShell'

const CATEGORY_ICONS = {
  tur: MapPin,
  muze: Landmark,
  yemek: UtensilsCrossed,
  ulasim: Plane,
  alisveris: ShoppingBag,
} as const

const CATEGORY_STYLES: Record<PlanCategory, string> = {
  tur: 'bg-teal-50 text-teal-600',
  muze: 'bg-violet-50 text-violet-600',
  yemek: 'bg-amber-50 text-amber-600',
  ulasim: 'bg-sky-50 text-sky-600',
  alisveris: 'bg-blue-50 text-blue-600',
}

function sortPlans(plans: PlanItem[]) {
  return [...plans].sort((a, b) =>
    a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date),
  )
}

type SwipePlanCardProps = {
  plan: PlanItem
  onToggleReminder: (plan: PlanItem) => void
  onDelete: (plan: PlanItem) => void
  onLongPress: (plan: PlanItem) => void
}

function SwipePlanCard({ plan, onToggleReminder, onDelete, onLongPress }: SwipePlanCardProps) {
  const [offset, setOffset] = useState(0)
  const [dragging, setDragging] = useState(false)
  const start = useRef<{ x: number; offset: number } | null>(null)
  const longPressTimer = useRef<number | null>(null)
  const moved = useRef(false)

  const CategoryIcon = CATEGORY_ICONS[plan.category] ?? MapPin

  const clearLongPress = () => {
    if (longPressTimer.current !== null) {
      window.clearTimeout(longPressTimer.current)
      longPressTimer.current = null
    }
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    start.current = { x: event.clientX, offset }
    moved.current = false
    setDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
    longPressTimer.current = window.setTimeout(() => {
      if (!moved.current) {
        setOffset(0)
        onLongPress(plan)
      }
    }, 620)
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!start.current) return
    const delta = event.clientX - start.current.x
    if (Math.abs(delta) > 5) {
      moved.current = true
      clearLongPress()
    }
    setOffset(Math.max(-88, Math.min(0, start.current.offset + delta)))
  }

  const handlePointerUp = () => {
    clearLongPress()
    if (start.current) {
      setOffset(offset < -40 ? -88 : 0)
      start.current = null
    }
    setDragging(false)
  }

  return (
    <div
      className="relative overflow-hidden rounded-2xl"
      style={{ isolation: 'isolate' }}
    >
      <button
        type="button"
        onClick={() => {
          setOffset(0)
          onDelete(plan)
        }}
        className="absolute inset-0 flex items-center justify-end rounded-2xl bg-slate-700 text-white transition-opacity duration-150"
        style={{ opacity: offset !== 0 ? 1 : 0 }}
      >
        <span className="flex w-20 flex-col items-center justify-center gap-1">
          <Trash2 size={17} />
          <span className="text-[10.5px] font-semibold">Delete</span>
        </span>
      </button>

      <div
        role="group"
        aria-label={`${plan.title} plan`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onContextMenu={(event) => event.preventDefault()}
        onClick={() => {
          if (moved.current) {
            moved.current = false
            return
          }
          if (offset !== 0) setOffset(0)
        }}
        style={{
          transform: `translateX(${offset}px)`,
          backgroundColor: 'rgba(255,255,255,0.55)',
          border: '1px solid rgba(255,255,255,0.7)',
          backdropFilter: 'blur(24px) saturate(1.5)',
          WebkitBackdropFilter: 'blur(24px) saturate(1.5)',
          isolation: 'isolate',
        }}
        className={`relative touch-pan-y overflow-hidden rounded-2xl p-3 ${
          dragging ? '' : 'transition-transform duration-200 ease-out'
        }`}
      >
        <div className="relative flex items-start gap-2.5">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${CATEGORY_STYLES[plan.category]}`}
          >
            <CategoryIcon size={17} />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-bold tracking-wide text-teal-700">{plan.time}</p>
            <p className="mt-0.5 truncate text-[14px] font-semibold text-slate-800">{plan.title}</p>
            <p className="mt-1 flex items-center gap-1 truncate text-[11px] font-medium text-slate-500">
              <MapPin size={11} className="shrink-0" />
              <span className="truncate">{plan.placeName}</span>
            </p>
          </div>

          <button
            type="button"
            aria-label={plan.reminder ? 'Turn off reminder' : 'Turn on reminder'}
            aria-pressed={plan.reminder}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => onToggleReminder(plan)}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
              plan.reminder
                ? 'bg-amber-100 text-amber-600'
                : 'bg-slate-100 text-slate-400'
            }`}
          >
            {plan.reminder ? <Bell size={16} /> : <BellOff size={16} />}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function TodosTab() {
  const plans = useAppStore((s) => s.plans)
  const toggleReminder = useAppStore((s) => s.toggleReminder)
  const removePlan = useAppStore((s) => s.removePlan)
  const showBanner = useAppStore((s) => s.showBanner)
  const draftPlace = useAppStore((s) => s.draftPlace)
  const setDraftPlace = useAppStore((s) => s.setDraftPlace)

  const [formOpen, setFormOpen] = useState(draftPlace !== null)
  const [deleteTarget, setDeleteTarget] = useState<PlanItem | null>(null)

  useEffect(() => {
    if (draftPlace) setFormOpen(true)
  }, [draftPlace])

  const groups = useMemo(() => {
    const map = new Map<string, PlanItem[]>()
    sortPlans(plans).forEach((plan) => {
      const list = map.get(plan.date) ?? []
      list.push(plan)
      map.set(plan.date, list)
    })
    return [...map.entries()]
  }, [plans])

  const handleToggleReminder = (plan: PlanItem) => {
    toggleReminder(plan.id)
    showBanner(plan.reminder ? 'Reminder turned off' : 'Reminder turned on', 'info')
  }

  const handleDelete = (plan: PlanItem) => {
    removePlan(plan.id)
    setDeleteTarget(null)
    showBanner('Plan deleted', 'info')
  }

  return (
    <div className="flex min-h-full flex-col">
      {groups.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-16 pb-0 text-center">
          <span className="glass glass--card flex h-16 w-16 items-center justify-center text-teal-700">
            <CalendarDays size={26} />
          </span>
          <p className="mt-4 text-[14px] font-semibold text-slate-700">No plans yet</p>
          <p className="mt-1 max-w-[15rem] text-[12px] leading-relaxed text-slate-500">
            Use the + in the bottom right to add your first plan, or add a place from Explore.
          </p>
        </div>
      ) : (
        <div className="space-y-6 pb-0">
          {groups.map(([date, items]) => (
            <section key={date}>
              <div className="mb-2.5 flex items-center gap-2">
                <CalendarDays size={14} className="shrink-0 text-teal-700" />
                <h2 className="text-[13.5px] font-bold text-slate-800">{dayLabel(date)}</h2>
                <span className="h-px flex-1 bg-gradient-to-r from-slate-300/80 to-transparent" />
              </div>

              <ol className="relative ml-[7px] border-l border-dashed border-slate-300/80 pl-4">
                {items.map((plan) => (
                  <li key={plan.id} className="relative pb-2.5 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[22px] top-[22px] h-2.5 w-2.5 rounded-full border-2 border-white bg-teal-600 shadow-[0_0_0_2px_rgba(13,148,136,0.12)]"
                    />
                    <SwipePlanCard
                      plan={plan}
                      onToggleReminder={handleToggleReminder}
                      onDelete={handleDelete}
                      onLongPress={setDeleteTarget}
                    />
                  </li>
                ))}
              </ol>
            </section>
          ))}

          <p className="pt-1 text-center text-[11px] font-medium tracking-wide text-slate-400">
            No more plans
          </p>
        </div>
      )}

      <div className="pointer-events-none sticky bottom-[calc(var(--bottom-nav-height)+0.5rem)] z-20 mt-auto -mb-4 h-0 shrink-0">
        <button
          type="button"
          aria-label="Add plan"
          onClick={() => {
            setDraftPlace(null)
            setFormOpen(true)
          }}
          className="teal-glass app-press pointer-events-auto absolute bottom-0 right-1 grid h-14 w-14 place-items-center rounded-full text-white"
          style={{
            background: 'linear-gradient(135deg, #2DBDAE 0%, #0E7C7B 100%)',
            boxShadow: '0 8px 20px rgba(15,124,128,0.40)',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 60%)',
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border-[1.5px] border-white/45"
          />
          <Plus size={26} strokeWidth={2.25} className="relative" />
        </button>
      </div>

      {formOpen && <PlanAddSheet onClose={() => setFormOpen(false)} />}

      {deleteTarget && (
        <SheetShell
          title="Delete plan"
          description={deleteTarget.title}
          onClose={() => setDeleteTarget(null)}
        >
          <p className="text-[13px] leading-relaxed text-slate-600">
            This plan will be removed from your daily timeline. This action cannot be undone.
          </p>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => setDeleteTarget(null)}
              className="flex-1 rounded-2xl border border-white/70 bg-white/70 py-3 text-[13.5px] font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => handleDelete(deleteTarget)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-rose-500 py-3 text-[13.5px] font-semibold text-white"
            >
              <Trash2 size={16} />
              Delete plan
            </button>
          </div>
        </SheetShell>
      )}
    </div>
  )
}
