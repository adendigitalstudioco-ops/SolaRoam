import { memo, useCallback, useMemo, useState } from 'react'
import { Search, SearchX, Star, Volume2, X } from 'lucide-react'
import {
  POCKET_CATEGORIES,
  getPocketPhrases,
  type PocketCategoryId,
  type PocketPhrase,
} from '../../mock/pocket'
import { useAppStore } from '../../store/useAppStore'
import { canSpeak, speak } from '../../utils/speech'

type CategoryFilter = 'all' | PocketCategoryId

const CATEGORY_FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...POCKET_CATEGORIES,
]

function pocketFavoriteKey(languageId: string, phraseId: string) {
  return `pocket:${languageId}:${phraseId}`
}

function fold(value: string) {
  return value
    .toLocaleLowerCase('en-US')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

type PocketRowProps = {
  phrase: PocketPhrase
  favorite: boolean
  onSpeak: (phrase: PocketPhrase) => void
  onToggleFavorite: (phraseId: string) => void
}

const PocketRow = memo(function PocketRow({
  phrase,
  favorite,
  onSpeak,
  onToggleFavorite,
}: PocketRowProps) {
  return (
    <article className="glass-lite flex items-start gap-3 rounded-[var(--app-radius-md)] p-3.5">
      <div className="min-w-0 flex-1">
        <span className="inline-flex items-center rounded-full bg-[#0E7C86]/10 px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] text-[#0A5E66]">
          {phrase.categoryLabel}
        </span>
        <p className="mt-1.5 text-[15px] leading-snug font-bold text-[#1C2A2C]">{phrase.tr}</p>
        <p className="mt-0.5 text-[14px] leading-snug font-semibold text-[#0E7C86]">
          {phrase.text}
        </p>
        <p className="mt-1 text-[11px] leading-snug font-medium text-[#8A9798] italic">
          {phrase.phonetic}
        </p>
      </div>

      <div className="flex shrink-0 flex-col gap-1.5">
        <button
          type="button"
          onClick={() => onSpeak(phrase)}
          aria-label={`Listen to “${phrase.tr}”`}
          className="app-press flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/55 text-[#0A5E66] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]/60"
        >
          <Volume2 size={18} strokeWidth={1.9} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onToggleFavorite(phrase.id)}
          aria-pressed={favorite}
          aria-label={
            favorite
              ? `Remove “${phrase.tr}” from favorites`
              : `Add “${phrase.tr}” to favorites`
          }
          className={`app-press flex h-10 w-10 items-center justify-center rounded-full border shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]/60 ${
            favorite
              ? 'border-amber-300/80 bg-amber-100/80 text-amber-600'
              : 'border-white/70 bg-white/55 text-[#8A9798] hover:bg-white/80'
          }`}
        >
          <Star
            size={18}
            strokeWidth={1.9}
            fill={favorite ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  )
})

export default function PocketGuideTab({ languageId }: { languageId: string }) {
  const languageFavorites = useAppStore((s) => s.languageFavorites)
  const toggleLanguageFavorite = useAppStore((s) => s.toggleLanguageFavorite)
  const showBanner = useAppStore((s) => s.showBanner)

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  const phrases = useMemo(() => getPocketPhrases(languageId), [languageId])
  const favoriteSet = useMemo(() => new Set(languageFavorites), [languageFavorites])

  const filtered = useMemo(() => {
    const needle = fold(query)
    return phrases.filter((phrase) => {
      if (favoritesOnly && !favoriteSet.has(pocketFavoriteKey(languageId, phrase.id))) {
        return false
      }
      if (category !== 'all' && phrase.category !== category) return false
      if (!needle) return true
      return [phrase.tr, phrase.text, phrase.phonetic].some((value) =>
        fold(value).includes(needle),
      )
    })
  }, [phrases, favoriteSet, favoritesOnly, languageId, category, query])

  const handleSpeak = useCallback(
    (phrase: PocketPhrase) => {
      if (!canSpeak() || !speak(phrase.text, languageId)) {
        showBanner('Text-to-speech is not supported on this device', 'info')
      }
    },
    [languageId, showBanner],
  )

  const handleToggleFavorite = useCallback(
    (phraseId: string) => {
      toggleLanguageFavorite(pocketFavoriteKey(languageId, phraseId))
    },
    [languageId, toggleLanguageFavorite],
  )

  const emptyTitle = favoritesOnly ? 'No favorites yet' : 'No results found'
  const emptyDescription = favoritesOnly
    ? 'Tap the star on any card to collect the phrases you use most here.'
    : 'Try changing the search text or category filter.'

  return (
    <div>
      <div className="glass glass--pill mt-4 flex items-center gap-2 py-1.5 pr-1.5 pl-3.5">
        <Search size={16} strokeWidth={2} className="shrink-0 text-[#6B7A7B]" aria-hidden="true" />
        <label htmlFor="pocket-search" className="sr-only">
          Search phrases
        </label>
        <input
          id="pocket-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search phrases"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-2 text-[13px] font-medium text-[#1C2A2C] outline-none placeholder:text-[#9AA5A5]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="app-press flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#6B7A7B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]/60"
          >
            <X size={15} aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setFavoritesOnly((value) => !value)}
          aria-pressed={favoritesOnly}
          aria-label={favoritesOnly ? 'Favorites only is on' : 'Show favorites only'}
          className={`app-press flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]/60 ${
            favoritesOnly
              ? 'border-amber-300/80 bg-amber-100 text-amber-600'
              : 'border-white/70 bg-white/55 text-[#6B7A7B] hover:bg-white/80'
          }`}
        >
          <Star
            size={18}
            strokeWidth={1.9}
            fill={favoritesOnly ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div
        role="group"
        aria-label="Phrase categories"
        className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pt-0.5 pb-1"
      >
        {CATEGORY_FILTERS.map((item) => {
          const active = category === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              aria-pressed={active}
              className={`app-press flex h-10 shrink-0 items-center rounded-full border px-3.5 text-[12px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]/60 ${
                active
                  ? 'border-[#0E7C86] bg-[#0E7C86] text-white shadow-[0_8px_18px_-10px_rgba(14,124,134,0.75)]'
                  : 'glass-lite border-white/70 text-[#42595B]'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 px-1">
        <p className="text-[11px] font-semibold text-[#6B7A7B]">{filtered.length} phrases</p>
        {favoritesOnly && (
          <span className="text-[10px] font-bold tracking-[0.12em] text-amber-600 uppercase">
            Favorites
          </span>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-2 space-y-2.5">
          {filtered.map((phrase) => (
            <PocketRow
              key={phrase.id}
              phrase={phrase}
              favorite={favoriteSet.has(pocketFavoriteKey(languageId, phrase.id))}
              onSpeak={handleSpeak}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="glass-lite mt-4 flex flex-col items-center rounded-[var(--app-radius-md)] px-6 py-10 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/65 text-[#0E7C86] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
            {favoritesOnly ? (
              <Star size={24} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <SearchX size={24} strokeWidth={1.6} aria-hidden="true" />
            )}
          </span>
          <p className="mt-3 text-sm font-semibold text-[#1C2A2C]">{emptyTitle}</p>
          <p className="mt-1.5 max-w-[17rem] text-xs leading-relaxed text-[#6B7A7B]">
            {emptyDescription}
          </p>
        </div>
      )}
    </div>
  )
}
