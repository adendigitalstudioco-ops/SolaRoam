import type { CSSProperties } from 'react'
import ExploreSheet from './ExploreSheet'
import Icon from './Icon'
import type { IconName } from './Icon'
import type { ExploreCategory, ExploreItem } from '../data/explore'
import { isOpenNow } from '../data/explore'
import { formatPrice } from '../utils/price'
import { useRemoteImage } from '../utils/useRemoteImage'

type ExplorePlaceSheetProps = {
  item: ExploreItem
  onClose: () => void
}

type CategoryKey = 'restoran' | 'tarihi' | 'alisveris' | 'etkinlik'

type CategoryConfig = {
  icon: IconName
  iconColor: string
  iconBoxColor: string
  markerColor: string
  label: string
  sections: {
    rating: boolean
    openStatus: boolean
    phone: boolean
    ticket: boolean
  }
}

const CATEGORY_CONFIG: Record<CategoryKey, CategoryConfig> = {
  restoran: {
    icon: 'utensils',
    iconColor: '#C2610C',
    iconBoxColor: '#FDEBD3',
    markerColor: '#D97706',
    label: 'Restaurant',
    sections: { rating: true, openStatus: true, phone: true, ticket: false },
  },
  tarihi: {
    icon: 'landmark',
    iconColor: '#8A5A2B',
    iconBoxColor: '#F3E8D8',
    markerColor: '#A16207',
    label: 'Historic Site',
    sections: { rating: true, openStatus: true, phone: true, ticket: false },
  },
  alisveris: {
    icon: 'shopping-bag',
    iconColor: '#0F766E',
    iconBoxColor: '#D5F2EE',
    markerColor: '#0D9488',
    label: 'Shopping',
    sections: { rating: true, openStatus: true, phone: true, ticket: false },
  },
  etkinlik: {
    icon: 'ticket',
    iconColor: '#7C3AED',
    iconBoxColor: '#EDE5FD',
    markerColor: '#7C3AED',
    label: 'Event',
    sections: { rating: false, openStatus: true, phone: false, ticket: true },
  },
}

const CATEGORY_KEYS: Record<ExploreCategory, CategoryKey> = {
  yemek: 'restoran',
  tarihi: 'tarihi',
  alisveris: 'alisveris',
  etkinlik: 'etkinlik',
}

const STAR_RANGE = [0, 1, 2, 3, 4]

function formatClock(value?: string): string | null {
  if (!value) return null
  return value.replace(':', '.')
}

type TicketItem = { name: string; priceTRY: number }

type PlaceExtras = {
  description?: string
  about?: string
  summary?: string
  updatedNote?: string
  date?: string
  eventDate?: string
  startDate?: string
  openDays?: string
  hours?: string
  workingHours?: string | { days?: string; hours?: string }[]
  visitHours?: string
  visitingHours?: string
  duration?: string
  recommendedDuration?: string
  entryFee?: number | string
  entryPrice?: number
  ticketPrice?: number | string
  isFree?: boolean
  ticketPrices?: TicketItem[]
  tickets?: TicketItem[]
}

const CARD_CLASS = 'rounded-2xl bg-white px-4 py-[18px]'

const LIGHT_TEXT_SHADOW: CSSProperties = { textShadow: '0 1px 3px rgba(0,0,0,0.65)' }

const ABOUT_STYLE: CSSProperties = {
  display: '-webkit-box',
  WebkitLineClamp: 4,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
} as CSSProperties

function SectionHeader({ title, note }: { title: string; note?: string }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h3 className="text-[13px] font-bold uppercase tracking-widest text-[#64748B]">{title}</h3>
      {note && <span className="shrink-0 text-[13px] text-[#6B7280]">{note}</span>}
    </div>
  )
}

function PriceBlock({ amount, light = false }: { amount: number; light?: boolean }) {
  const price = formatPrice(amount)
  const solShort = price.solValue.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return (
    <span className="shrink-0 text-right">
      <span
        className={`block text-[17px] font-bold leading-tight ${light ? 'text-white' : 'text-[#1E293B]'}`}
        style={light ? LIGHT_TEXT_SHADOW : undefined}
      >
        {price.fiat}
      </span>
      <span
        className={`mt-0.5 block text-[13px] leading-tight ${light ? 'text-white/80' : 'text-[#6B7280]'}`}
        style={light ? LIGHT_TEXT_SHADOW : undefined}
      >
        ≈ {solShort} SOL
      </span>
    </span>
  )
}

function FreeValue({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`shrink-0 text-[17px] font-bold ${light ? 'text-white' : 'text-[#1E293B]'}`}
      style={light ? LIGHT_TEXT_SHADOW : undefined}
    >
      Free
    </span>
  )
}

function toAmount(value: number | string | undefined): number | undefined {
  if (typeof value === 'number') return Number.isFinite(value) ? value : undefined
  if (typeof value === 'string') {
    const cleaned = value.replace(/[^\d,.]/g, '').replace(/\.(?=\d{3})/g, '').replace(',', '.')
    if (!cleaned) return undefined
    const parsed = Number(cleaned)
    return Number.isFinite(parsed) ? parsed : undefined
  }
  return undefined
}

const PRODUCT_KEYWORDS: Record<string, string> = {
  'günün çorbası': 'soup',
  çorba: 'soup',
  'ana yemek': 'dish,dinner',
  tatlı: 'dessert',
  kahve: 'coffee',
  çay: 'tea',
  ayran: 'ayran',
  dondurma: 'ice cream',
  baklava: 'baklava',
  lokum: 'turkish delight',
  simit: 'simit',
  börek: 'pastry',
  döner: 'doner',
  kebap: 'kebab',
  köfte: 'meatball',
  pide: 'pide',
  lahmacun: 'lahmacun',
  pilav: 'rice',
  balık: 'fish',
  tavuk: 'chicken',
  salata: 'salad',
  makarna: 'pasta',
  tost: 'toast',
  sandviç: 'sandwich',
  kurabiye: 'cookie',
  hediye: 'souvenir',
  takı: 'jewelry',
  seramik: 'ceramic',
  halı: 'carpet',
  lamba: 'lamp',
  mum: 'candle',
  çanta: 'bag',
  baharat: 'spice',
  kupa: 'mug',
  defter: 'notebook',
}

function toWikiTitle(english: string): string {
  return english
    .split(',')[0]
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase('en') + word.slice(1))
    .join(' ')
}

function productWikiTitle(name: string, kind: CategoryKey): string {
  const key = name.toLocaleLowerCase('tr').trim()
  if (kind === 'restoran' && key === 'günün çorbası') return 'Soup'
  if (kind === 'restoran' && key === 'ana yemek') return 'Main course'
  if (kind === 'restoran' && key === 'tatlı') return 'Dessert'
  for (const [term, english] of Object.entries(PRODUCT_KEYWORDS)) {
    if (key.includes(term)) return toWikiTitle(english)
  }
  return kind === 'alisveris' ? 'Souvenir' : 'Food'
}

function ProductRow({
  product,
  kind,
}: {
  product: TicketItem
  index: number
  kind: CategoryKey
}) {
  const imageUrl = useRemoteImage(productWikiTitle(product.name, kind), product.name)
  return (
    <li className="relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl px-4 py-[18px]">
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: '#374151',
          filter: 'blur(3px) brightness(0.7)',
          transform: 'scale(1.1)',
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0.15))' }}
      />
      <span
        className="relative z-10 min-w-0 flex-1 text-[16px] text-white"
        style={LIGHT_TEXT_SHADOW}
      >
        {product.name}
      </span>
      <span className="relative z-10 shrink-0">
        {product.priceTRY === 0 ? <FreeValue light /> : <PriceBlock amount={product.priceTRY} light />}
      </span>
    </li>
  )
}

export default function ExplorePlaceSheet({ item, onClose }: ExplorePlaceSheetProps) {
  const config = CATEGORY_CONFIG[CATEGORY_KEYS[item.category]] ?? CATEGORY_CONFIG.restoran
  const rating = item.rating
  const filled = Math.round(rating ?? 0)
  const products = item.products ?? []

  const addressParts = item.address.split(',').map((part) => part.trim()).filter(Boolean)
  const area = addressParts.length > 1 ? addressParts.slice(1).join(', ') : item.address

  const phone = (item as { phone?: string }).phone
  const distance = (item as { distance?: string }).distance

  const open = isOpenNow(item)
  const openFrom = formatClock(item.openFrom)
  const openTo = formatClock(item.openTo)
  const isEvent = item.category === 'etkinlik'

  const categoryKey = CATEGORY_KEYS[item.category]
  const showCloseButton = categoryKey !== 'restoran' && categoryKey !== 'alisveris'
  const extra = item as ExploreItem & PlaceExtras
  const description = (extra.description ?? extra.about ?? extra.summary ?? '').trim()

  const entryRaw = extra.entryFee ?? extra.entryPrice ?? extra.ticketPrice
  const entryFree = extra.isFree === true || entryRaw === 0 || entryRaw === 'Ücretsiz' || entryRaw === 'free'
  const entryAmount = entryFree ? undefined : toAmount(entryRaw)
  const hasEntry = entryFree || entryAmount !== undefined

  const visitHoursText =
    extra.visitHours ?? extra.visitingHours ?? (openFrom && openTo ? `${openFrom} - ${openTo}` : undefined)
  const durationText = extra.duration ?? extra.recommendedDuration

  const eventDate = extra.date ?? extra.eventDate ?? extra.startDate
  const eventTime = item.time ? formatClock(item.time) : null
  const ticketItems: TicketItem[] = extra.ticketPrices ?? extra.tickets ?? products

  let hoursRows: { days: string; hours: string }[] = []
  if (Array.isArray(extra.workingHours)) {
    hoursRows = extra.workingHours
      .map((row) => ({ days: row.days ?? '', hours: row.hours ?? '' }))
      .filter((row) => row.days && row.hours)
  } else {
    const hoursText =
      typeof extra.workingHours === 'string'
        ? extra.workingHours
        : extra.hours ?? (openFrom && openTo ? `${openFrom} - ${openTo}` : '')
    if (hoursText) hoursRows = [{ days: extra.openDays ?? 'Every day', hours: hoursText }]
  }

  const openLabel = isEvent
    ? item.time
      ? `Today · ${formatClock(item.time)}`
      : null
    : open
      ? openTo
        ? `Open · until ${openTo}`
        : 'Open'
      : openFrom
        ? `Closed · opens at ${openFrom}`
        : 'Closed'

  const showRating = config.sections.rating && rating !== undefined && rating !== null
  const showStatus = config.sections.openStatus && Boolean(openLabel)
  const showPhone = config.sections.phone && Boolean(phone)
  const showSecondButton = config.sections.ticket || showPhone
  const showRow2 = showRating || showStatus

  const statusStyle = isEvent
    ? 'bg-[#EDE5FD] text-[#5B21B6]'
    : open
      ? 'bg-[#DCFCE7] text-[#166534]'
      : 'bg-[#FEE2E2] text-[#991B1B]'

  return (
    <ExploreSheet onClose={onClose} title={undefined}>
      <div className="relative rounded-[28px] bg-[#F3F4F6] px-4 pt-2 pb-5">
        {(categoryKey === 'tarihi' || categoryKey === 'etkinlik') && (
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#CBD5E1]" />
        )}

        <div className="flex items-start gap-3">
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
            style={{ backgroundColor: config.iconBoxColor, color: config.iconColor }}
          >
            <Icon name={config.icon} size={26} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-[22px] font-bold leading-tight text-[#1E293B]">
              {item.name}
            </h2>
            <p className="mt-1 truncate text-[14px] text-[#6B7280]">
              {config.label} · {area}
            </p>
          </div>
          {showCloseButton && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E5E7EB] text-slate-700"
            >
              <Icon name="x" size={20} />
            </button>
          )}
        </div>

        {showRow2 && (
          <div className="mt-4 flex items-center justify-between gap-3">
            {showRating ? (
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <div className="flex items-center gap-0.5">
                  {STAR_RANGE.map((index) => (
                    <Icon
                      key={index}
                      name="star"
                      size={16}
                      strokeWidth={1.6}
                      className={index < filled ? 'fill-current text-[#F59E0B]' : 'text-slate-300'}
                    />
                  ))}
                </div>
                <span className="text-[14px] font-bold text-slate-800">
                  {rating!.toLocaleString('en-US', {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })}
                </span>
                <span className="text-[12px] text-[#6B7280]">
                  {item.reviewCount ? `${item.reviewCount.toLocaleString('en-US')} reviews` : 'reviews'}
                </span>
              </div>
            ) : (
              <span />
            )}
            {showStatus && (
              <span
                className={`shrink-0 rounded-full px-3 py-1.5 text-[12.5px] font-medium ${statusStyle}`}
              >
                {openLabel}
              </span>
            )}
          </div>
        )}

        <div className="mt-4 flex gap-2.5">
          <button
            type="button"
            className="flex h-12 flex-[1.6] items-center justify-center gap-2 rounded-2xl bg-[#1E293B] text-[14px] font-semibold text-white"
          >
            <Icon name="navigation" size={18} />
            Directions
          </button>
          {showSecondButton && (
            <button
              type="button"
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border border-[#D1D5DB] bg-white text-[14px] font-semibold text-slate-800"
            >
              <Icon name={config.sections.ticket ? 'ticket' : 'phone'} size={18} />
              {config.sections.ticket ? 'Tickets' : 'Call'}
            </button>
          )}
          <button
            type="button"
            aria-label="Bookmark"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D1D5DB] bg-white text-slate-800"
          >
            <Icon name="bookmark" size={18} />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Icon name="map-pin" size={18} className="shrink-0 text-[#6B7280]" />
          <span className="min-w-0 flex-1 text-[15px] text-[#6B7280]">{item.address}</span>
          {distance && <span className="shrink-0 text-[13px] font-medium text-[#6B7280]">{distance}</span>}
        </div>
      </div>

      <div className="mt-4 space-y-5 pb-3">
        {categoryKey === 'restoran' && products.length > 0 && (
          <section>
            <SectionHeader title="Product Prices" note={extra.updatedNote ?? 'Updated 3 days ago'} />
            <ul className="space-y-2.5">
              {products.map((product, index) => (
                <ProductRow key={product.name} product={product} index={index} kind="restoran" />
              ))}
            </ul>
          </section>
        )}

        {categoryKey === 'alisveris' && (
          products.length > 0 ? (
            <section>
              <SectionHeader title="Product Prices" note={extra.updatedNote ?? 'Updated 3 days ago'} />
              <ul className="space-y-2.5">
                {products.map((product, index) => (
                  <ProductRow key={product.name} product={product} index={index} kind="alisveris" />
                ))}
              </ul>
            </section>
          ) : hoursRows.length > 0 ? (
            <section>
              <SectionHeader title="Opening Hours" />
              <div className={`${CARD_CLASS} space-y-3`}>
                {hoursRows.map((row) => (
                  <div key={`${row.days}-${row.hours}`} className="flex items-center justify-between gap-3">
                    <span className="min-w-0 flex-1 text-[16px] text-[#1E293B]">{row.days}</span>
                    <span className="shrink-0 text-[15px] font-semibold text-[#1E293B]">{row.hours}</span>
                  </div>
                ))}
              </div>
            </section>
          ) : null
        )}

        {categoryKey === 'tarihi' && (
          <>
            {description && (
              <section>
                <SectionHeader title="About" />
                <div className={CARD_CLASS}>
                  <p className="text-[15px] leading-relaxed text-[#334155]" style={ABOUT_STYLE}>{description}</p>
                </div>
              </section>
            )}

            {(hasEntry || visitHoursText || durationText) && (
              <section>
                <SectionHeader title="Visit Info" />
                <ul className="space-y-2.5">
                  {hasEntry && (
                    <li className={`${CARD_CLASS} flex items-center justify-between gap-3`}>
                      <span className="min-w-0 flex-1 text-[16px] text-[#1E293B]">Entry fee</span>
                      {entryFree ? <FreeValue /> : entryAmount !== undefined ? <PriceBlock amount={entryAmount} /> : null}
                    </li>
                  )}
                  {visitHoursText && (
                    <li className={`${CARD_CLASS} flex items-center justify-between gap-3`}>
                      <span className="min-w-0 flex-1 text-[16px] text-[#1E293B]">Visiting hours</span>
                      <span className="shrink-0 text-[15px] font-semibold text-[#1E293B]">{visitHoursText}</span>
                    </li>
                  )}
                  {durationText && (
                    <li className={`${CARD_CLASS} flex items-center justify-between gap-3`}>
                      <span className="min-w-0 flex-1 text-[16px] text-[#1E293B]">Recommended duration</span>
                      <span className="shrink-0 text-[15px] font-semibold text-[#1E293B]">{durationText}</span>
                    </li>
                  )}
                </ul>
              </section>
            )}
          </>
        )}

        {categoryKey === 'etkinlik' && (
          <>
            {(eventDate || eventTime) && (
              <section>
                <SectionHeader title="Date & Time" />
                <div className={`${CARD_CLASS} flex items-center justify-between gap-3`}>
                  <span className="flex min-w-0 flex-1 items-center gap-2 text-[16px] text-[#1E293B]">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#6B7280]" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                    <span className="truncate">{eventDate ?? 'Today'}</span>
                  </span>
                  {eventTime && <span className="shrink-0 text-[16px] font-semibold text-[#1E293B]">{eventTime}</span>}
                </div>
              </section>
            )}

            {(ticketItems.length > 0 || extra.isFree === true) && (
              <section>
                <SectionHeader title="Ticket Prices" />
                <ul className="space-y-2.5">
                  {ticketItems.length > 0 ? (
                    ticketItems.map((ticket) => (
                      <li key={ticket.name} className={`${CARD_CLASS} flex items-center justify-between gap-3`}>
                        <span className="min-w-0 flex-1 text-[16px] text-[#1E293B]">{ticket.name}</span>
                        {ticket.priceTRY === 0 ? <FreeValue /> : <PriceBlock amount={ticket.priceTRY} />}
                      </li>
                    ))
                  ) : (
                    <li className={`${CARD_CLASS} flex items-center justify-between gap-3`}>
                      <span className="min-w-0 flex-1 text-[16px] text-[#1E293B]">Ticket</span>
                      <FreeValue />
                    </li>
                  )}
                </ul>
              </section>
            )}

            {description && (
              <section>
                <SectionHeader title="About" />
                <div className={CARD_CLASS}>
                  <p className="text-[15px] leading-relaxed text-[#334155]" style={ABOUT_STYLE}>{description}</p>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </ExploreSheet>
  )
}
