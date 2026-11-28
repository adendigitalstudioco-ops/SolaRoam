import { useState } from 'react'
import {
  Landmark,
  MapPin,
  Plane,
  ShoppingBag,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react'
import {
  PLAN_CATEGORY_LABELS,
  todayISO,
  type PlanCategory,
  type PlanItem,
} from '../../mock/plans'
import { useAppStore } from '../../store/useAppStore'
import SheetShell from './SheetShell'

type PlanAddSheetProps = {
  onClose: () => void
}

const CATEGORY_ICONS: Record<PlanCategory, LucideIcon> = {
  tur: MapPin,
  muze: Landmark,
  yemek: UtensilsCrossed,
  ulasim: Plane,
  alisveris: ShoppingBag,
}

const CATEGORIES = Object.keys(PLAN_CATEGORY_LABELS) as PlanCategory[]

const inputClass =
  'w-full rounded-xl border border-white/70 bg-white/85 px-3 py-2.5 text-[13.5px] font-medium text-slate-800 outline-none transition-colors placeholder:font-normal placeholder:text-slate-400 focus:border-teal-600/70 focus:bg-white'

export default function PlanAddSheet({ onClose }: PlanAddSheetProps) {
  const addPlan = useAppStore((s) => s.addPlan)
  const showBanner = useAppStore((s) => s.showBanner)
  const draftPlace = useAppStore((s) => s.draftPlace)
  const setDraftPlace = useAppStore((s) => s.setDraftPlace)

  const [title, setTitle] = useState(draftPlace?.name ?? '')
  const [category, setCategory] = useState<PlanCategory>('tur')
  const [date, setDate] = useState(draftPlace ? '' : todayISO())
  const [time, setTime] = useState(draftPlace ? '' : '10:00')
  const [placeName, setPlaceName] = useState(draftPlace?.location ?? '')

  const canSave = title.trim().length > 0 && date.length > 0 && time.length > 0

  const handleClose = () => {
    setDraftPlace(null)
    onClose()
  }

  const handleSave = () => {
    if (!canSave) return
    const plan: PlanItem = {
      id: `plan-${Date.now()}`,
      date: date || todayISO(),
      time: time || '10:00',
      title: title.trim(),
      placeName: placeName.trim() || 'Istanbul',
      category,
      reminder: true,
      lat: 41.0082,
      lng: 28.9784,
    }
    addPlan(plan)
    showBanner('Plan added', 'success')
    setDraftPlace(null)
    onClose()
  }

  return (
    <SheetShell
      title="Add plan"
      description="Enter a name, category, date, and time; add a location if you like."
      onClose={handleClose}
    >
      <div className="space-y-3">
        <label className="block">
          <span className="mb-1 block text-[11px] font-semibold tracking-wide text-slate-500">
            Plan name
          </span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Hagia Sophia Tour"
            className={inputClass}
            autoFocus
          />
        </label>

        <div>
          <span className="mb-1.5 block text-[11px] font-semibold tracking-wide text-slate-500">
            Category
          </span>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((key) => {
              const CategoryIcon = CATEGORY_ICONS[key]
              const active = category === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCategory(key)}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                    active
                      ? 'border-teal-600/40 bg-teal-600 text-white shadow-sm'
                      : 'border-white/70 bg-white/70 text-slate-600'
                  }`}
                >
                  <CategoryIcon size={14} />
                  {PLAN_CATEGORY_LABELS[key]}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold tracking-wide text-slate-500">
              Date
            </span>
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold tracking-wide text-slate-500">
              Time
            </span>
            <input
              type="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1 block text-[11px] font-semibold tracking-wide text-slate-500">
            Location
          </span>
          <input
            value={placeName}
            onChange={(event) => setPlaceName(event.target.value)}
            placeholder="e.g. Sultanahmet Mosque"
            className={inputClass}
          />
        </label>

        <button
          type="button"
          onClick={handleSave}
          disabled={!canSave}
          className={`mt-1 w-full rounded-2xl py-3 text-[14px] font-semibold text-white shadow-sm transition-colors ${
            canSave ? 'teal-glass relative bg-teal-600 active:bg-teal-700' : 'cursor-not-allowed bg-slate-300'
          }`}
        >
          Add to plan
        </button>
      </div>
    </SheetShell>
  )
}
