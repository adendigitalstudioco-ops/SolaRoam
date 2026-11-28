import { ArrowRight } from 'lucide-react'

type PrimaryButtonProps = {
  label: string
  onClick: () => void
  disabled?: boolean
}

export default function PrimaryButton({ label, onClick, disabled = false }: PrimaryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`glass app-press pointer-events-auto relative inline-flex w-full items-center justify-center gap-2 overflow-hidden px-6 text-[17px] font-semibold text-white transition-[transform,filter] duration-150 active:scale-[0.98] active:brightness-110 ${
        disabled ? 'pointer-events-none opacity-45' : ''
      }`}
      style={{
        height: 44,
        borderRadius: 999,
        background:
          'linear-gradient(180deg, rgba(139,92,246,.96), rgba(88,52,225,.96))',
        WebkitBackdropFilter: 'blur(10px) saturate(140%)',
        backdropFilter: 'blur(10px) saturate(140%)',
        border: '1px solid rgba(255,255,255,.18)',
        boxShadow:
          '0 8px 20px rgba(110,60,240,.30), inset 0 1px 0 rgba(255,255,255,.22)',
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 100%)',
        }}
      />
      <span className="relative">{label}</span>
      <ArrowRight size={20} strokeWidth={2} className="relative" />
    </button>
  )
}
