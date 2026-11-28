import type { ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'

type SettingsSubPageProps = {
  title: string
  onBack: () => void
  children: ReactNode
  className?: string
}

export default function SettingsSubPage({
  title,
  onBack,
  children,
  className,
}: SettingsSubPageProps) {
  return (
    <div className={`page-enter relative z-10 flex min-h-0 flex-1 flex-col ${className ?? ''}`}>
      <header className="flex shrink-0 items-center gap-3 pb-3">
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          className="glass glass--pill app-press grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#1E2A4A]"
        >
          <ChevronLeft size={20} strokeWidth={2} />
        </button>
        <h1 className="min-w-0 truncate text-[24px] font-bold leading-tight tracking-[-0.02em] text-[#1E2A4A]">
          {title}
        </h1>
      </header>

      <div
        tabIndex={0}
        className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pb-4 outline-none"
      >
        {children}
      </div>
    </div>
  )
}
