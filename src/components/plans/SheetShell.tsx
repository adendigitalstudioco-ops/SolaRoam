import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

type SheetShellProps = {
  title: string
  description?: string
  onClose: () => void
  children: ReactNode
}

export default function SheetShell({ title, description, onClose, children }: SheetShellProps) {
  const [target, setTarget] = useState<HTMLElement | null>(null)

  useEffect(() => {
    setTarget(document.getElementById('app-surface'))
  }, [])

  if (!target) return null

  return createPortal(
    <div className="absolute inset-0 z-[120] flex flex-col justify-end">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="offline-sheet relative flex max-h-[88%] flex-col overflow-hidden rounded-t-[28px] border-t border-white/70 bg-white/85 shadow-[0_-18px_50px_-20px_rgba(15,23,42,0.5)] backdrop-blur-2xl"
      >
        <div className="flex shrink-0 justify-center pt-3 pb-1">
          <span className="h-1.5 w-11 rounded-full bg-slate-300" />
        </div>

        <div className="flex shrink-0 items-start justify-between gap-3 px-5 pb-2">
          <div className="min-w-0">
            <h2 className="text-[20px] font-bold tracking-tight text-slate-800">{title}</h2>
            {description && (
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">{description}</p>
            )}
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500"
          >
            <X size={16} />
          </button>
        </div>

        <div
          tabIndex={0}
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] outline-none"
        >
          {children}
        </div>
      </section>
    </div>,
    target,
  )
}
