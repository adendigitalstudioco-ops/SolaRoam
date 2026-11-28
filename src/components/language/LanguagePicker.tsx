import { useMemo, useState } from 'react'
import { Check, Search } from 'lucide-react'
import { LEARNING_LANGUAGES, type LanguageOption } from '../../config/languages'
import { normalizeTr } from '../../utils/text'
import ScreenBackground from './ScreenBackground'
import BackButton from './BackButton'
import PrimaryButton from './PrimaryButton'

type LanguagePickerProps = {
  initialId?: string | null
  onContinue: (language: LanguageOption) => void
  onBack: () => void
}

const glassSurface = {
  background: 'rgba(255,255,255,0.14)',
  WebkitBackdropFilter: 'blur(16px) saturate(160%)',
  backdropFilter: 'blur(16px) saturate(160%)',
  border: '1px solid rgba(255,255,255,0.35)',
  boxShadow:
    '0 12px 32px -14px rgba(2,10,30,0.55), inset 0 1px 0 rgba(255,255,255,0.4)',
} as const

const flagUrl = (cc: string, width: 'w320' | 'w640' = 'w640') =>
  `https://flagcdn.com/${width}/${cc}.png`

const LANG_NATIVE: Record<string, string> = {
  english: 'English',
  japanese: '日本語',
  french: 'Français',
  spanish: 'Español',
}

const LANG_PHOTO: Record<string, string> = {
  english: '/lang/london.jpg',
  japanese: '/lang/tokyo.jpg',
  french: '/lang/paris.jpg',
  spanish: '/lang/barcelona.jpg',
}

const PHOTO_MASK =
  'linear-gradient(90deg, transparent 0%, transparent 32%, rgba(0,0,0,.5) 55%, #000 85%)'

export default function LanguagePicker({ initialId, onContinue, onBack }: LanguagePickerProps) {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    if (initialId) return initialId
    const english = LEARNING_LANGUAGES.find(
      (language) => normalizeTr(language.name) === 'english',
    )
    return english?.id ?? null
  })

  const filtered = useMemo(() => {
    const q = normalizeTr(query.trim())
    if (!q) return LEARNING_LANGUAGES
    return LEARNING_LANGUAGES.filter(
      (language) =>
        normalizeTr(language.name).includes(q) ||
        normalizeTr(language.native).includes(q) ||
        normalizeTr(language.id).includes(q),
    )
  }, [query])

  const selected = LEARNING_LANGUAGES.find((language) => language.id === selectedId) ?? null

  return (
    <div
      className="language-picker relative flex h-full min-h-0 flex-col overflow-hidden"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <ScreenBackground />

      <BackButton onClick={onBack} />

      <div className="relative z-10 flex h-full min-h-0 flex-col">
        <header className="shrink-0 px-[28px] pt-[calc(var(--safe-top)+56px)]">
          <div
            className="h-1 w-[42px] rounded-full"
            style={{ background: 'linear-gradient(90deg,#7c4dff,#a78bfa)' }}
          />
          <h1 className="screen-title mt-4">
            <span className="text-white">Level Up</span>{' '}
            <span className="accent">Your Language</span>
          </h1>
          <p className="screen-subtitle mt-2">
            Connect with the language of the places you visit.
          </p>
        </header>

        <div className="mt-[22px] shrink-0 px-[28px]">
          <div
            className="glass flex items-center gap-3 px-4"
            style={{
              height: 46,
              borderRadius: 999,
              background: 'rgba(255,255,255,0.03)',
              WebkitBackdropFilter: 'blur(24px) saturate(180%)',
              backdropFilter: 'blur(24px) saturate(180%)',
              border: '1px solid rgba(255,255,255,0.12)',
              boxShadow:
                '0 6px 18px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.18)',
            }}
          >
            <Search
              size={20}
              strokeWidth={1.75}
              className="shrink-0"
              style={{ color: 'rgba(255,255,255,0.7)' }}
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search languages..."
              aria-label="Search languages"
              className="h-full min-w-0 flex-1 bg-transparent text-[16px] font-medium text-white placeholder:text-white/45 outline-none [-webkit-tap-highlight-color:transparent] focus:outline-none focus:ring-0"
              style={{ outline: 'none', boxShadow: 'none' }}
            />
          </div>
        </div>

        <div
          tabIndex={0}
          className="mt-5 min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-[28px] pt-[14px] pb-[calc(9.5rem+env(safe-area-inset-bottom))] outline-none"
        >
          <div className="space-y-[10px]" style={{ paddingTop: 14 }}>
            {filtered.map((language) => {
              const active = language.id === selectedId
              const key = normalizeTr(language.name)
              const native = LANG_NATIVE[key] ?? language.native
              const photo = LANG_PHOTO[key]
              return (
                <div key={language.id} className="relative" style={{ height: 68, overflow: 'visible' }}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(language.id)}
                    aria-pressed={active}
                    className="app-press relative flex h-full w-full items-center overflow-hidden text-left transition-all duration-200"
                    style={{
                      borderRadius: 24,
                      paddingLeft: 0,
                      paddingRight: 16,
                      background: active ? 'rgba(60,35,120,0.85)' : 'rgba(28,20,44,0.9)',
                      border: active
                        ? '1.5px solid rgba(139,92,246,.7)'
                        : '1px solid rgba(255,255,255,0.1)',
                      boxShadow: active ? '0 0 8px rgba(139,92,246,.22)' : 'none',
                    }}
                  >
                    {photo && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          zIndex: 0,
                          borderRadius: 'inherit',
                          background: `url(${photo}) right center / cover no-repeat`,
                          WebkitMaskImage: PHOTO_MASK,
                          maskImage: PHOTO_MASK,
                        }}
                      />
                    )}
                    {photo && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          zIndex: 0,
                          borderRadius: 'inherit',
                          background: 'rgba(60,30,110,.4)',
                          mixBlendMode: 'multiply',
                          WebkitMaskImage: PHOTO_MASK,
                          maskImage: PHOTO_MASK,
                        }}
                      />
                    )}

                    <span
                      aria-hidden="true"
                      className="absolute"
                      style={{
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: '42%',
                        zIndex: 1,
                        borderRadius: 'inherit',
                        backgroundImage: `linear-gradient(rgba(10,6,24,.25), rgba(10,6,24,.25)), url(${flagUrl(language.cc)})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        WebkitMaskImage:
                          'linear-gradient(90deg, #000 0%, #000 45%, transparent 100%)',
                        maskImage:
                          'linear-gradient(90deg, #000 0%, #000 45%, transparent 100%)',
                      }}
                    />
                    <span
                      className="relative min-w-0 truncate text-[19px] font-semibold text-white"
                      style={{
                        paddingLeft: 20,
                        zIndex: 2,
                        textShadow: '0 1px 6px rgba(0,0,0,.6)',
                      }}
                    >
                      {language.name}
                    </span>

                    <span
                      className={`glass-chip lang-chip ml-auto ${active ? 'is-selected' : ''}`}
                      style={{ zIndex: 2 }}
                    >
                      {native}
                    </span>
                  </button>

                  {active && (
                    <span
                      className="absolute z-20 flex items-center justify-center rounded-full text-white"
                      style={{
                        top: -8,
                        right: -6,
                        width: 26,
                        height: 26,
                        background: 'linear-gradient(135deg, #9333ea, #7c3aed)',
                        boxShadow: '0 2px 6px rgba(0,0,0,.3)',
                      }}
                    >
                      <Check size={14} strokeWidth={3} />
                    </span>
                  )}
                </div>
              )
            })}

            {filtered.length === 0 && (
              <div
                className="mt-2 rounded-2xl px-5 py-8 text-center text-white"
                style={glassSurface}
              >
                <p className="text-sm font-semibold">No language found</p>
                <p className="mt-1 text-xs leading-relaxed text-white/70">
                  Try a different language name.
                </p>
              </div>
            )}
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-[28px] pt-10 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
          style={{
            background:
              'linear-gradient(to top, rgba(9,17,34,0.92) 0%, rgba(9,17,34,0.72) 45%, rgba(9,17,34,0) 100%)',
          }}
        >
          <PrimaryButton
            label="Continue"
            onClick={() => selected && onContinue(selected)}
            disabled={!selected}
          />
          <div
            aria-hidden="true"
            className="mx-auto mt-3 rounded-full"
            style={{ width: 134, height: 5, background: 'rgba(255,255,255,0.3)' }}
          />
        </div>
      </div>
    </div>
  )
}
