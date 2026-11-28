import type { LucideIcon } from 'lucide-react'
import { ChevronRight } from 'lucide-react'

export type SettingsTone = 'teal' | 'violet' | 'sky' | 'amber' | 'emerald' | 'fuchsia'

const TONE_STYLES: Record<SettingsTone, string> = {
  teal: 'bg-teal-50 text-teal-600',
  violet: 'bg-violet-50 text-violet-600',
  sky: 'bg-sky-50 text-sky-600',
  amber: 'bg-amber-50 text-amber-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  fuchsia: 'bg-fuchsia-50 text-fuchsia-600',
}

type SettingsCardProps = {
  icon: LucideIcon
  label: string
  tone: SettingsTone
  delay: number
  onClick: () => void
}

export default function SettingsCard({
  icon: CardIcon,
  label,
  tone,
  delay,
  onClick,
}: SettingsCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="glass glass--card app-press profile-rise flex w-full items-center gap-3.5 px-4 py-3.5 text-left"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${TONE_STYLES[tone]}`}
      >
        <CardIcon size={20} strokeWidth={1.9} />
      </span>
      <span className="min-w-0 flex-1 truncate text-[15px] font-semibold tracking-[-0.01em] text-[#1E2A4A]">
        {label}
      </span>
      <ChevronRight size={18} strokeWidth={1.75} className="shrink-0 text-[#8A96A8]" />
    </button>
  )
}
