import { Download, FileText, X } from 'lucide-react'
import MemoryCard from './MemoryCard'
import type { CollectedCard } from '../store/useAppStore'
import { useAppStore } from '../store/useAppStore'
import { downloadCardJpeg } from '../utils/exportCard'

export default function MemoryCardModal({
  card,
  onClose,
}: {
  card: CollectedCard
  onClose: () => void
}) {
  const showBanner = useAppStore((s) => s.showBanner)
  const markDemoStep = useAppStore((s) => s.markDemoStep)

  const handleJpeg = () => {
    try {
      downloadCardJpeg(card)
      markDemoStep('card')
      showBanner('Memory Card downloaded as JPEG', 'success')
    } catch {
      showBanner('Download failed', 'error')
    }
  }

  const handlePdf = () => {
    showBanner('Demo: PDF export is active', 'info')
  }

  return (
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed left-1/2 top-1/2 z-[2000] flex h-[100dvh] w-full -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden bg-slate-900/80 p-4 backdrop-blur-sm min-[500px]:h-[calc(100dvh-1.5rem)] min-[500px]:max-h-[844px] min-[500px]:w-[390px] min-[500px]:rounded-[2.5rem]"
    >
      <div className="relative flex max-h-full w-full max-w-[280px] flex-col">
        <button
          onClick={onClose}
          className="absolute -right-2 -top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg"
        >
          <X size={16} />
        </button>

        <div className="overflow-y-auto pb-1">
          <MemoryCard card={card} />

          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={handleJpeg}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-600 py-2.5 text-xs font-semibold text-white shadow-sm"
            >
              <Download size={14} />
              Download as JPEG
            </button>
            <button
              onClick={handlePdf}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 py-2.5 text-xs font-semibold text-white"
            >
              <FileText size={14} />
              Download as PDF
            </button>
          </div>

          <p className="mt-2 text-center text-[10px] text-white/60">
            Memory Card added to your passport.
          </p>
        </div>
      </div>
    </div>
  )
}
