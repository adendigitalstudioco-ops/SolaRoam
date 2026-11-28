import { ArrowLeft } from 'lucide-react'

type SettingsPlaceholderProps = {
  title: string
  onBack: () => void
}

export default function SettingsPlaceholder({ title, onBack }: SettingsPlaceholderProps) {
  return (
    <div className="page-enter relative z-10 flex flex-1 flex-col">
      <header className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          className="glass glass--pill app-press grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#1E2A4A]"
        >
          <ArrowLeft size={19} strokeWidth={1.9} />
        </button>
        <h1 className="text-[24px] font-bold leading-tight tracking-[-0.02em] text-[#1E2A4A]">
          {title}
        </h1>
      </header>

      <div className="flex flex-1 items-center justify-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-[#A3ACAC]">
          Coming Soon
        </p>
      </div>
    </div>
  )
}
