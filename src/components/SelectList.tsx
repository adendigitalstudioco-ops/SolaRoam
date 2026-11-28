import { useMemo, useState, type ReactNode } from 'react'
import { ArrowRight, Check, Search } from 'lucide-react'
import type { ListItem } from '../mock/lists'

type SelectListProps = {
  items: ListItem[]
  activeIds?: string[]
  value: string
  onChange: (id: string) => void
  placeholder: string
  title: string
  activeLabel?: string
  actionLabel?: string
  onConfirm: () => void
  confirmDisabled?: boolean
  renderIcon?: (item: ListItem) => ReactNode
  iconPosition?: 'left' | 'right'
}

const normalize = (text: string) =>
  text
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

export default function SelectList({
  items,
  activeIds,
  value,
  onChange,
  placeholder,
  title,
  activeLabel,
  actionLabel = 'Continue',
  onConfirm,
  confirmDisabled,
  renderIcon,
  iconPosition = 'right',
}: SelectListProps) {
  const [query, setQuery] = useState('')

  const isActive = (item: ListItem) => item.active || (activeIds?.includes(item.id) ?? false)
  const activeItems = items.filter(isActive)

  const sorted = useMemo(() => {
    const q = normalize(query.trim())
    const filtered = q
      ? items.filter(
          (item) => normalize(item.name).includes(q) || normalize(item.native ?? '').includes(q),
        )
      : items

    return [...filtered].sort((a, b) => {
      const aActive = isActive(a)
      const bActive = isActive(b)
      if (aActive !== bActive) return aActive ? -1 : 1
      return a.name.localeCompare(b.name, 'en')
    })
  }, [items, query, activeIds])

  const maskStyle = {
    maskImage:
      'linear-gradient(to bottom, transparent 0, black 16px, black calc(100% - 16px), transparent 100%)',
    WebkitMaskImage:
      'linear-gradient(to bottom, transparent 0, black 16px, black calc(100% - 16px), transparent 100%)',
  }

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <div className="shrink-0">
        <h2 className="text-xl font-bold text-white drop-shadow">{title}</h2>
        <p className="mt-1 text-xs text-white/80 drop-shadow">
          {activeItems.length} {activeLabel ?? 'options'} active now
        </p>

        <div className="glass mt-4 flex h-9 items-center gap-2 rounded-full px-3">
          <Search size={15} className="text-white/80" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            className="h-full min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/60 outline-none"
          />
        </div>
      </div>

      <div className="relative mt-4 min-h-0 flex-1">
        <div className="glass-card pointer-events-none absolute inset-0 rounded-3xl" />
        <div
          tabIndex={0}
          className="relative h-full overflow-x-hidden overflow-y-auto overscroll-contain rounded-3xl p-2 outline-none"
          style={maskStyle}
        >
          {sorted.length === 0 ? (
            <p className="py-10 text-center text-sm text-white/80">No results found</p>
          ) : (
            <div className="space-y-2">
              {sorted.map((item) => {
                const active = isActive(item)
                const selected = value === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!active}
                    onClick={() => onChange(item.id)}
                    className={`relative flex h-16 w-full items-center overflow-hidden rounded-2xl border text-left transition-transform active:scale-[0.99] ${
                      selected
                        ? 'border-transparent ring-2 ring-emerald-400/80'
                        : 'border-transparent'
                    } ${active ? '' : 'pointer-events-none'}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`fi-${item.cc} absolute inset-0 ${active ? 'brightness-110 saturate-110' : ''}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 ${active ? 'bg-black/10' : 'bg-black/30'}`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background: active
                          ? 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 38%, rgba(0,0,0,0.02) 100%)'
                          : 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.1) 100%)',
                      }}
                    />

                    <span className={`relative flex min-w-0 flex-1 items-center gap-2 px-4 ${active ? '' : 'opacity-60'}`}>
                      {renderIcon && iconPosition === 'left' ? (
                        <span className="flex shrink-0 items-center">{renderIcon(item)}</span>
                      ) : null}
                      <span className="truncate text-sm font-semibold text-white">
                        {item.name}
                      </span>
                      <span className="shrink-0 text-sm font-medium text-white/70">
                        / {item.native ?? item.id}
                      </span>
                    </span>

                    {renderIcon && iconPosition === 'right' ? (
                      <span className="relative mr-3 shrink-0">{renderIcon(item)}</span>
                    ) : null}

                    {selected && active ? (
                      <span className="relative mr-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-slate-950">
                        <Check size={14} strokeWidth={2.5} />
                      </span>
                    ) : null}

                    {!active ? (
                      <>
                        <span className="absolute inset-0 rounded-2xl bg-black/45" />
                        <span className="relative mr-3 shrink-0 rounded-full bg-white/20 px-2 py-1 text-[10px] font-semibold text-white/90">
                          Coming soon
                        </span>
                      </>
                    ) : null}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 shrink-0">
        <button
          type="button"
          onClick={onConfirm}
          disabled={confirmDisabled}
          className={`glass-btn inline-flex h-12 w-full items-center justify-center gap-1.5 px-6 text-sm font-semibold text-white ${
            confirmDisabled ? 'pointer-events-none opacity-50' : ''
          }`}
        >
          {actionLabel}
          {actionLabel === 'Continue' && <ArrowRight size={17} strokeWidth={1.75} />}
        </button>
      </div>
    </div>
  )
}