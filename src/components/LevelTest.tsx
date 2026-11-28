import { useState } from 'react'
import { ArrowRight, CheckCircle2, Headphones, Volume2, X } from 'lucide-react'
import type { LanguageTheme } from '../config/themes'
import { LEVEL_BADGES, LEVEL_TEST_QUESTIONS, levelFromScore } from '../mock/language'
import { useAppStore } from '../store/useAppStore'
import { BadgeCircle } from './Roadmap'

export default function LevelTest({
  theme,
  onDone,
  canClose = false,
}: {
  theme: LanguageTheme
  onDone: () => void
  canClose?: boolean
}) {
  const setLanguageLevel = useAppStore((s) => s.setLanguageLevel)
  const addBadge = useAppStore((s) => s.addBadge)
  const showBanner = useAppStore((s) => s.showBanner)

  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [built, setBuilt] = useState<string[]>([])
  const [playing, setPlaying] = useState(false)
  const [playedOnce, setPlayedOnce] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [level, setLevel] = useState<'A1' | 'A2' | 'B1' | null>(null)

  const question = LEVEL_TEST_QUESTIONS[step]
  const total = LEVEL_TEST_QUESTIONS.length

  const resetStep = () => {
    setSelected(null)
    setBuilt([])
    setPlaying(false)
    setPlayedOnce(false)
  }

  const finish = (correct: number) => {
    const finalLevel = levelFromScore(correct)
    setLanguageLevel(finalLevel)
    addBadge(LEVEL_BADGES[finalLevel])
    showBanner(`Your level: ${finalLevel} · You earned the ${LEVEL_BADGES[finalLevel].name} badge`, 'success')
    setLevel(finalLevel)
  }

  const next = () => {
    let correct = false
    if (question.type === 'order') {
      correct = built.join(' ') === question.answer.join(' ')
    } else {
      correct = selected === question.answer
    }
    const nextCount = correctCount + (correct ? 1 : 0)
    setCorrectCount(nextCount)
    if (step + 1 >= total) {
      finish(nextCount)
    } else {
      setStep(step + 1)
      resetStep()
    }
  }

  const canContinue =
    question.type === 'order' ? built.length === question.words.length : selected !== null

  return (
    <div className="fixed left-1/2 top-1/2 z-[2100] flex h-[100dvh] w-full -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm min-[500px]:h-[calc(100dvh-1.5rem)] min-[500px]:max-h-[844px] min-[500px]:w-[390px] min-[500px]:rounded-[2.5rem]">
      <div className="flex max-h-full w-full max-w-[350px] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        {level ? (
          <div className="flex flex-col items-center px-6 py-7 text-center">
            <div
              className="mb-4 flex h-16 w-16 items-center justify-center rounded-full text-2xl"
              style={{ backgroundColor: `${theme.primary}18`, color: theme.primary }}
            >
              {theme.flag}
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Test complete</p>
            <h2 className="mt-1 text-3xl font-bold text-slate-900">Level {level}</h2>
            <p className="mt-2 text-sm text-slate-500">
              You answered {correctCount} of {total} questions correctly. Your roadmap was prepared accordingly.
            </p>
            <div className="my-5">
              <BadgeCircle badge={LEVEL_BADGES[level]} size={88} />
            </div>
            <p className="text-sm font-semibold text-slate-700">{LEVEL_BADGES[level].name} badge earned</p>
            <p className="mt-1 text-xs text-slate-400">{theme.tagline}</p>
            <button
              onClick={onDone}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold text-white shadow-sm"
              style={{ backgroundColor: theme.primary }}
            >
              Start your language journey
              <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between px-5 pt-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Level test · {step + 1}/{total}
                </p>
                <h2 className="text-lg font-bold text-slate-800">Let us get to know you</h2>
              </div>
              {canClose && (
                <button
                  onClick={onDone}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="mx-5 mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${((step + 1) / total) * 100}%`, backgroundColor: theme.primary }}
              />
            </div>

            <div className="flex-1 overflow-y-auto px-5 pb-5 pt-4">
              <span
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold"
                style={{ backgroundColor: `${theme.primary}14`, color: theme.primary }}
              >
                {question.helper}
              </span>
              <h3 className="mt-3 text-base font-semibold leading-snug text-slate-800">{question.prompt}</h3>

              {question.type === 'choice' && (
                <div className="mt-4 space-y-2">
                  {question.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => setSelected(option)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                        selected === option
                          ? 'border-transparent text-slate-900 shadow-sm'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                      style={selected === option ? { backgroundColor: `${theme.primary}12`, borderColor: theme.primary } : undefined}
                    >
                      {option}
                      {selected === option && <CheckCircle2 size={18} style={{ color: theme.primary }} />}
                    </button>
                  ))}
                </div>
              )}

              {question.type === 'order' && (
                <div className="mt-4">
                  <div
                    className="flex min-h-14 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3"
                    style={{ borderColor: `${theme.primary}55`, backgroundColor: `${theme.primary}08` }}
                  >
                    {built.length === 0 && <span className="text-xs text-slate-400">Pick the words in order</span>}
                    {built.map((word) => (
                      <button
                        key={word}
                        onClick={() => setBuilt(built.filter((item) => item !== word))}
                        className="rounded-xl px-3 py-1.5 text-sm font-semibold text-white shadow-sm"
                        style={{ backgroundColor: theme.primary }}
                      >
                        {word}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {question.words
                      .filter((word) => !built.includes(word))
                      .map((word) => (
                        <button
                          key={word}
                          onClick={() => setBuilt([...built, word])}
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm"
                        >
                          {word}
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {question.type === 'listen' && (
                <div className="mt-4">
                  <button
                    onClick={() => {
                      setPlaying(true)
                      window.setTimeout(() => {
                        setPlaying(false)
                        setPlayedOnce(true)
                      }, 1600)
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold text-white shadow-sm"
                    style={{ backgroundColor: theme.primary }}
                  >
                    <Headphones size={18} className={playing ? 'animate-pulse' : ''} />
                    {playing ? 'Listening...' : playedOnce ? 'Listen again' : 'Play audio'}
                  </button>
                  {playedOnce && (
                    <div className="mt-2 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs italic text-slate-500">
                      <Volume2 size={14} />
                      Demo transcript: “{question.transcript}”
                    </div>
                  )}
                  <div className="mt-3 space-y-2">
                    {question.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => setSelected(option)}
                        className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium ${
                          selected === option ? 'text-slate-900' : 'border-slate-200 bg-white text-slate-600'
                        }`}
                        style={
                          selected === option
                            ? { backgroundColor: `${theme.primary}12`, borderColor: theme.primary }
                            : undefined
                        }
                      >
                        {option}
                        {selected === option && <CheckCircle2 size={18} style={{ color: theme.primary }} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 px-5 py-4">
              <button
                disabled={!canContinue}
                onClick={next}
                className="flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold text-white shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
                style={{ backgroundColor: theme.primary }}
              >
                {step + 1 >= total ? 'Calculate my level' : 'Continue'}
                <ArrowRight size={16} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
