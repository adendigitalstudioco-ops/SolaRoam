import Icon from './Icon'
import type { ExploreItem } from '../data/explore'
import { CATEGORY_META } from '../data/explore'
import { formatPrice } from '../utils/price'

type ExploreInfoPopupProps = {
  item: ExploreItem
  onClose: () => void
}

export default function ExploreInfoPopup({ item, onClose }: ExploreInfoPopupProps) {
  const meta = CATEGORY_META[item.category]
  const price = formatPrice(item.priceTRY)

  return (
    <div
      className="absolute inset-0 z-[100] flex items-center justify-center bg-slate-900/35 px-7 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-[19rem] rounded-[24px] border border-white/75 bg-white/85 p-5 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.6)] backdrop-blur-2xl"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500"
        >
          <Icon name="x" size={16} />
        </button>

        <span
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${meta.color}18`, color: meta.color }}
        >
          <Icon name={meta.icon} size={21} />
        </span>

        <span
          className="mt-3 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold"
          style={{ backgroundColor: `${meta.color}16`, color: meta.color }}
        >
          {meta.label}
        </span>

        <h3 className="mt-1.5 pr-8 text-[19px] font-bold leading-tight tracking-tight text-slate-800">
          {item.name}
        </h3>

        <dl className="mt-3.5 space-y-2.5">
          <div className="flex items-start gap-2.5">
            <Icon name="calendar" size={16} className="mt-0.5 shrink-0 text-slate-400" />
            <div className="min-w-0">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Date
              </dt>
              <dd className="text-[13px] font-medium text-slate-700">{item.date}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Icon name="compass" size={16} className="mt-0.5 shrink-0 text-slate-400" />
            <div className="min-w-0">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Time
              </dt>
              <dd className="text-[13px] font-medium text-slate-700">{item.time}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Icon name="map-pin" size={16} className="mt-0.5 shrink-0 text-slate-400" />
            <div className="min-w-0">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Address
              </dt>
              <dd className="text-[13px] font-medium leading-snug text-slate-700">{item.address}</dd>
            </div>
          </div>
        </dl>

        <div className="mt-4 flex items-end justify-between rounded-2xl bg-teal-50/80 px-3.5 py-2.5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-700/70">
              Price
            </p>
            <p className="text-[17px] font-bold text-teal-800">
              {item.priceTRY === 0 ? 'Free' : price.fiat}
            </p>
          </div>
          {item.priceTRY > 0 && (
            <p className="text-[11.5px] font-medium text-teal-700/80">≈ {price.sol}</p>
          )}
        </div>
      </div>
    </div>
  )
}
