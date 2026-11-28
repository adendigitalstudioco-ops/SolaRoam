import { useEffect, useState, type CSSProperties } from 'react'
import Icon, { type IconName } from '../Icon'
import Portal from '../Portal'
import { triggerHaptic } from '../../utils/haptics'

type ActionId = 'pay' | 'receive' | 'send'

type WalletAction = {
  id: ActionId
  label: string
  icon: IconName
  title: string
  description: string
  tone: string
  glow: string
}

type PayOption = {
  id: 'qr' | 'nfc' | 'transfer'
  title: string
  description: string
  icon: IconName
  tone: string
}

const ACTIONS: WalletAction[] = [
  {
    id: 'pay',
    label: 'Pay',
    icon: 'qr-code',
    title: 'Payment Method',
    description: 'Pay with QR, NFC or bank transfer.',
    tone: '#0E7C86',
    glow: 'rgba(14, 124, 134, 0.4)',
  },
  {
    id: 'receive',
    label: 'Receive',
    icon: 'arrow-down',
    title: 'Receive Money',
    description: 'Receive money into your wallet.',
    tone: '#0E9F7A',
    glow: 'rgba(20, 184, 122, 0.4)',
  },
  {
    id: 'send',
    label: 'Send',
    icon: 'arrow-up',
    title: 'Send Money',
    description: 'Send money from your wallet.',
    tone: '#7C3AED',
    glow: 'rgba(153, 69, 255, 0.4)',
  },
]

const PAY_OPTIONS: PayOption[] = [
  {
    id: 'qr',
    title: 'Pay with QR',
    description: 'Open the camera and scan a QR code.',
    icon: 'qr-code',
    tone: '#0E7C86',
  },
  {
    id: 'nfc',
    title: 'Pay with NFC',
    description: 'Hold your phone near the terminal.',
    icon: 'nfc',
    tone: '#7C3AED',
  },
  {
    id: 'transfer',
    title: 'Bank Transfer',
    description: 'Send via IBAN or wallet address.',
    icon: 'landmark',
    tone: '#0E9F7A',
  },
]

export default function WalletActions() {
  const [sheet, setSheet] = useState<ActionId | null>(null)
  const [payDetail, setPayDetail] = useState<PayOption | null>(null)

  useEffect(() => {
    if (!sheet) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (payDetail) {
        setPayDetail(null)
      } else {
        setSheet(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [sheet, payDetail])

  const openSheet = (id: ActionId) => {
    setPayDetail(null)
    setSheet(id)
  }

  const closeSheet = () => {
    setSheet(null)
    setPayDetail(null)
  }

  const activeAction = sheet ? ACTIONS.find((action) => action.id === sheet) ?? null : null
  const title = payDetail?.title ?? activeAction?.title ?? ''
  const description = payDetail?.description ?? activeAction?.description ?? ''

  return (
    <>
      <div className="relative z-10 mt-4 grid grid-cols-3 gap-3">
        {ACTIONS.map((action) => (
          <button
            key={action.id}
            type="button"
            aria-label={action.title}
            aria-haspopup="dialog"
            onPointerDown={() => triggerHaptic()}
            onClick={() => openSheet(action.id)}
            className="wallet-action"
            style={{ '--wallet-glow': action.glow } as CSSProperties}
          >
            <span className="wallet-action__icon" style={{ color: action.tone }}>
              <Icon name={action.icon} size={22} strokeWidth={1.9} />
            </span>
            <span className="text-[12px] font-semibold tracking-wide text-slate-700">
              {action.label}
            </span>
          </button>
        ))}
      </div>

      {sheet && (
        <Portal>
          <div className="absolute inset-0 z-[120] flex flex-col justify-end">
            <button
              type="button"
                  aria-label="Close"
              onClick={closeSheet}
              className="wallet-sheet-overlay"
            />

            <section
              role="dialog"
              aria-modal="true"
              aria-label={title}
              className="wallet-sheet relative flex max-h-[88%] flex-col"
            >
              <div className="flex shrink-0 justify-center pt-3 pb-1">
                <span className="h-1.5 w-11 rounded-full bg-slate-300/80" />
              </div>

              <div className="flex shrink-0 items-start justify-between gap-3 px-5 pb-2">
                <div className="min-w-0">
                  {payDetail && (
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic()
                        setPayDetail(null)
                      }}
                      className="mb-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E7C86]"
                    >
                      <Icon name="chevron-left" size={14} />
                      Payment methods
                    </button>
                  )}
                  <h2 className="text-[20px] font-bold tracking-tight text-slate-800">{title}</h2>
                  {description && (
                    <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">
                      {description}
                    </p>
                  )}
                </div>

                <button
                  type="button"
              aria-label="Close"
                  onClick={closeSheet}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/55 text-slate-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
                >
                  <Icon name="x" size={15} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
                {sheet === 'pay' && !payDetail ? (
                  <div className="mt-2 space-y-2.5">
                    {PAY_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onPointerDown={() => triggerHaptic()}
                        onClick={() => setPayDetail(option)}
                        className="wallet-sheet-row"
                      >
                        <span className="wallet-sheet-row__icon" style={{ color: option.tone }}>
                          <Icon name={option.icon} size={20} />
                        </span>
                        <span className="min-w-0 flex-1 text-left">
                          <span className="block text-[14px] font-bold text-slate-800">
                            {option.title}
                          </span>
                          <span className="mt-0.5 block text-[11.5px] leading-snug text-slate-500">
                            {option.description}
                          </span>
                        </span>
                        <Icon name="chevron-right" size={16} className="shrink-0 text-slate-400" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 flex flex-col items-center justify-center rounded-[22px] border border-dashed border-white/70 bg-white/25 px-6 py-12 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/55 text-slate-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                      <Icon name="sparkles" size={22} />
                    </span>
                    <p className="mt-3 text-[13px] font-semibold text-slate-600">
                      This flow will be ready soon
                    </p>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-slate-400">
                      For now, you can explore the design.
                    </p>
                  </div>
                )}
              </div>
            </section>
          </div>
        </Portal>
      )}
    </>
  )
}
