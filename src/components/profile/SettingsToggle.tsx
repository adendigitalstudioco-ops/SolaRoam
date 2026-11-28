import { LockKeyhole, type LucideIcon } from 'lucide-react'

type SettingsToggleProps = {
  icon: LucideIcon
  title: string
  description?: string
  value: boolean
  onChange: (value: boolean) => void
  disabled?: boolean
  className?: string
}

export default function SettingsToggle({
  icon: RowIcon,
  title,
  description,
  value,
  onChange,
  disabled = false,
  className,
}: SettingsToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      aria-label={title}
      disabled={disabled}
      onClick={() => onChange(!value)}
      className={`flex w-full items-center gap-3 px-4 py-3 text-left ${
        disabled ? 'cursor-not-allowed opacity-50' : 'app-press'
      } ${className ?? ''}`}
    >
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] ${
          disabled ? 'bg-white/30 text-[#A3ACAC]' : 'bg-white/45 text-teal-600'
        }`}
      >
        <RowIcon size={18} strokeWidth={1.9} />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={`block truncate text-[14px] font-semibold tracking-[-0.01em] ${
            disabled ? 'text-[#8A96A8]' : 'text-[#1E2A4A]'
          }`}
        >
          {title}
        </span>
        {description ? (
          <span className="mt-0.5 block text-[11px] font-medium leading-snug text-[#8A96A8]">
            {description}
          </span>
        ) : null}
      </span>
      {disabled ? (
        <LockKeyhole size={15} strokeWidth={2} className="shrink-0 text-[#A3ACAC]" />
      ) : null}
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
          value ? 'bg-teal-600' : 'bg-[#C9D1D9]'
        } ${disabled ? 'opacity-70' : ''}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(30,42,74,0.28)] transition-[left] duration-200 ${
            value ? 'left-[22px]' : 'left-0.5'
          }`}
        />
      </span>
    </button>
  )
}
