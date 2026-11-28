import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, Sparkles } from 'lucide-react'
import MemoryCard from './MemoryCard'
import MemoryCardModal from './MemoryCardModal'
import { useAppStore, type CollectedCard } from '../store/useAppStore'

export default function CardGallery() {
  const cards = useAppStore((s) => s.cards)
  const [activeCard, setActiveCard] = useState<CollectedCard | null>(null)

  if (cards.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
          <Sparkles size={24} />
        </span>
        <p className="mt-3 text-sm font-bold text-slate-800">No cards yet, go explore</p>
        <p className="mt-1 text-xs text-slate-500">
          Start walking and collect Memory Cards at tourist spots.
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm"
        >
          <Compass size={15} />
          Go to Explore
        </Link>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => setActiveCard(card)}
            className="text-left transition-transform active:scale-[0.98]"
          >
            <MemoryCard card={card} />
          </button>
        ))}
      </div>
      {activeCard && <MemoryCardModal card={activeCard} onClose={() => setActiveCard(null)} />}
    </>
  )
}
