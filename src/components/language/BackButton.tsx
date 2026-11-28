import { ChevronLeft } from 'lucide-react'

type BackButtonProps = {
  onClick: () => void
}

export default function BackButton({ onClick }: BackButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close setup"
      className="app-press glass absolute z-50 flex shrink-0 items-center justify-center rounded-full text-white"
      style={{
        left: 'calc(env(safe-area-inset-left, 0px) + 32px)',
        top: 'calc(var(--safe-top) + 8px)',
        width: 41,
        height: 41,
        position: 'absolute',
      }}
    >
      <ChevronLeft size={20} strokeWidth={2} />
    </button>
  )
}
