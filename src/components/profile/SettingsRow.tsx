import type { ReactNode } from 'react'
import { ChevronRight, type LucideIcon } from 'lucide-react'

type SettingsRowProps = {
  icon: LucideIcon
  title: string
  description?: string
  value?: string
  right?: ReactNode
  showChevron?: boolean
  onClick?: () => void
  tone?: 'default' | 'danger'
  className?: string
}

export default function SettingsRow({
  icon: RowIcon,
  title,
  description,
  value,
  right,
  showChevron = true,
  onClick,
  tone = 'default',
  className,
}: SettingsRowProps) {
  const danger = tone === 'danger'
  const content = (
    <>
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] ${
          danger
            ? 'border-rose-200/70 bg-rose-500/10 text-rose-500'
            : 'border-white/70 bg-white/45 text-teal-600'
        }`}
      >
        <RowIcon size={18} strokeWidth={1.9} />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={`block truncate text-[14px] font-semibold tracking-[-0.01em] ${
            danger ? 'text-rose-600' : 'text-[#1E2A4A]'
          }`}
        >
          {title}
        </span>
        {description ? (
          <span
            className={`mt-0.5 block text-[11px] font-medium leading-snug ${
              danger ? 'text-rose-400' : 'text-[#8A96A8]'
            }`}
          >
            {description}
          </span>
        ) : null}
      </span>
      {value ? (
        <span className="shrink-0 text-[12px] font-semibold tabular-nums text-[#6B7789]">
          {value}
        </span>
      ) : null}
      {right ? (
        <span className="flex shrink-0 items-center">{right}</span>
      ) : onClick && showChevron ? (
        <ChevronRight size={18} strokeWidth={1.75} className="shrink-0 text-[#A3ACAC]" />
      ) : null}
    </>
  )

  const base = `flex w-full items-center gap-3 px-4 py-3 text-left ${className ?? ''}`

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`${base} app-press`}>
        {content}
      </button>
    )
  }

  return <div className={base}>{content}</div>
}
