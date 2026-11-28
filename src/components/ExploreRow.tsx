import Icon from './Icon'
import type { ExploreItem } from '../data/explore'
import { CATEGORY_META } from '../data/explore'

type ExploreRowProps = {
  item: ExploreItem
  favorite: boolean
  inPlan: boolean
  onToggleFavorite: () => void
  onAddToPlan: () => void
  onInfo: () => void
  onOpen: () => void
}

export default function ExploreRow({
  item,
  favorite,
  inPlan,
  onToggleFavorite,
  onAddToPlan,
  onInfo,
  onOpen,
}: ExploreRowProps) {
  const meta = CATEGORY_META[item.category]

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen()
        }
      }}
      className="flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-white/70 bg-white/80 px-3 py-2.5 shadow-[0_8px_20px_-18px_rgba(15,23,42,0.6)] transition-colors active:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]/50"
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${meta.color}18`, color: meta.color }}
      >
        <Icon name={meta.icon} size={19} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-semibold text-slate-800">
          {item.name}
        </span>
        <span className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-slate-500">
          <span style={{ color: meta.color }}>{meta.label}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{item.date}</span>
        </span>
      </span>

      <button
        type="button"
        aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        aria-pressed={favorite}
        onClick={(event) => {
          event.stopPropagation()
          onToggleFavorite()
        }}
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
          favorite ? 'text-rose-500' : 'text-slate-400'
        }`}
      >
        <Icon name="heart" size={18} className={favorite ? 'fill-current' : undefined} />
      </button>

      <button
        type="button"
        aria-label={inPlan ? 'Remove from plan' : "Add to today's plan"}
        aria-pressed={inPlan}
        onClick={(event) => {
          event.stopPropagation()
          onAddToPlan()
        }}
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
          inPlan ? 'bg-teal-600/10 text-teal-700' : 'text-slate-400'
        }`}
      >
        <Icon name={inPlan ? 'check' : 'plus'} size={18} strokeWidth={2.1} />
      </button>

      <button
        type="button"
        aria-label={`${item.name} details`}
        onClick={(event) => {
          event.stopPropagation()
          onInfo()
        }}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors"
      >
        <Icon name="info" size={18} />
      </button>
    </div>
  )
}
