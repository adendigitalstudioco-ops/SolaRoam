import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  Check,
  Mic,
  RotateCcw,
  SkipForward,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react'
import type { LanguageOption } from '../../config/languages'
import {
  getSpeechLang,
  isCjkLanguage,
  type LessonSentenceWord,
  type LessonWord,
  type RoadmapLesson,
} from '../../mock/roadmap'
import { useAppStore } from '../../store/useAppStore'
import {
  canSpeak,
  createRecognition,
  similarityScore,
  speak,
  supportsRecognition,
  type SpeechRecognitionLike,
} from '../../utils/speech'
import Portal from '../Portal'

type LessonFlowProps = {
  language: LanguageOption
  nodeId: string
  nodeTitle: string
  lesson: RoadmapLesson
  onClose: () => void
  onComplete: () => void
}

type Toast = { message: string; type: 'success' | 'error' | 'info' }

const STEP_LABELS = ['Memorize', 'Sentences', 'Quiz', 'Pronunciation']

function shuffle<T>(input: T[]): T[] {
  const copy = [...input]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = copy[i]
    copy[i] = copy[j]
    copy[j] = temp
  }
  return copy
}

type QuizQuestion = {
  prompt: string
  reading: string
  answer: string
  options: string[]
}

function buildQuiz(words: LessonWord[]): QuizQuestion[] {
  const picks = shuffle(words).slice(0, Math.min(5, words.length))
  return picks.map((word) => {
    const pool = shuffle(
      words.filter((item) => item.meaning !== word.meaning).map((item) => item.meaning),
    )
    const options = shuffle([word.meaning, ...pool.slice(0, 3)])
    return {
      prompt: word.text,
      reading: word.reading,
      answer: word.meaning,
      options,
    }
  })
}

function PrimaryButton({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="app-press w-full rounded-2xl bg-teal-600 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-14px_rgba(13,148,136,0.9)] transition-colors disabled:bg-slate-300 disabled:shadow-none"
    >
      {children}
    </button>
  )
}

function WordTile({
  word,
  languageId,
  favorite,
  onFavorite,
  ttsOk,
}: {
  word: LessonWord
  languageId: string
  favorite: boolean
  onFavorite: () => void
  ttsOk: boolean
}) {
  return (
    <div className="relative flex min-h-[120px] flex-col rounded-2xl border border-white/75 bg-white/80 p-3 shadow-[0_12px_26px_-20px_rgba(22,44,48,0.55)] backdrop-blur">
      <div className="flex items-start justify-between gap-1">
        <p className="text-[15px] leading-tight font-bold break-words text-[#1C2A2C]">
          {word.text}
        </p>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => speak(word.text, languageId)}
            disabled={!ttsOk}
            aria-label={`Listen to ${word.text}`}
            title={ttsOk ? 'Listen' : 'Text-to-speech is not supported in this browser'}
            className="app-press flex h-6 w-6 items-center justify-center rounded-full bg-white text-teal-600 shadow-sm disabled:text-slate-300"
          >
            <Volume2 size={13} />
          </button>
          <button
            type="button"
            onClick={onFavorite}
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
            className="app-press flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm"
          >
            <Star
              size={13}
              className={favorite ? 'fill-amber-400 text-amber-400' : 'text-slate-400'}
            />
          </button>
        </div>
      </div>
      <p className="mt-2 text-[11px] font-medium italic text-[#8A9798]">{word.reading}</p>
      <p className="mt-auto pt-2 text-[12px] leading-snug font-semibold text-[#42595B]">
        {word.meaning}
      </p>
    </div>
  )
}

export default function LessonFlow({
  language,
  nodeId,
  nodeTitle,
  lesson,
  onClose,
  onComplete,
}: LessonFlowProps) {
  const languageFavorites = useAppStore((s) => s.languageFavorites)
  const toggleLanguageFavorite = useAppStore((s) => s.toggleLanguageFavorite)

  const [step, setStep] = useState(0)
  const [toast, setToast] = useState<Toast | null>(null)
  const toastTimer = useRef<number | undefined>(undefined)
  const [selectedWord, setSelectedWord] = useState<LessonSentenceWord | null>(null)

  const ttsOk = useMemo(() => canSpeak(), [])
  const favoriteBase = useMemo(() => `${language.id}:${nodeId}`, [language.id, nodeId])

  const pushToast = (message: string, type: Toast['type']) => {
    setToast({ message, type })
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2400)
  }

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
      window.speechSynthesis?.cancel()
    },
    [],
  )

  const [quiz] = useState(() => buildQuiz(lesson.words))
  const [qIndex, setQIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [quizDone, setQuizDone] = useState(false)
  const currentQuestion = quiz[qIndex]

  const chooseOption = (option: string) => {
    if (picked || quizDone) return
    setPicked(option)
    if (option === currentQuestion.answer) setScore((value) => value + 1)
  }

  const nextQuestion = () => {
    if (qIndex + 1 >= quiz.length) {
      setQuizDone(true)
      return
    }
    setQIndex((value) => value + 1)
    setPicked(null)
  }

  const pronWords = useMemo(() => lesson.words.slice(0, 4), [lesson.words])
  const [passMap, setPassMap] = useState<Record<number, boolean>>({})
  const [activePron, setActivePron] = useState<number | null>(null)
  const [volume, setVolume] = useState(0)
  const [failedPron, setFailedPron] = useState<number | null>(null)
  const [micError, setMicError] = useState<string | null>(null)
  const [skipped, setSkipped] = useState(false)

  const streamRef = useRef<MediaStream | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const rafRef = useRef<number | undefined>(undefined)
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const recTimeoutRef = useRef<number | undefined>(undefined)

  const passedCount = pronWords.filter((_, index) => passMap[index]).length
  const allPassed = pronWords.length > 0 && passedCount === pronWords.length

  const releaseAudio = () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    rafRef.current = undefined
    if (audioCtxRef.current) void audioCtxRef.current.close().catch(() => undefined)
    audioCtxRef.current = null
    if (streamRef.current) streamRef.current.getTracks().forEach((track) => track.stop())
    streamRef.current = null
  }

  const stopRecognition = () => {
    if (recTimeoutRef.current) window.clearTimeout(recTimeoutRef.current)
    recTimeoutRef.current = undefined
    const recognition = recognitionRef.current
    recognitionRef.current = null
    if (recognition) {
      recognition.onresult = null
      recognition.onerror = null
      recognition.onend = null
      try {
        recognition.abort()
      } catch {
        /* ignore */
      }
    }
    releaseAudio()
    setActivePron(null)
    setVolume(0)
  }

  useEffect(
    () => () => {
      if (recTimeoutRef.current) window.clearTimeout(recTimeoutRef.current)
      recognitionRef.current?.abort()
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
      if (audioCtxRef.current) void audioCtxRef.current.close().catch(() => undefined)
      if (streamRef.current) streamRef.current.getTracks().forEach((track) => track.stop())
    },
    [],
  )

  const finishRecognition = (index: number, percent: number) => {
    if (percent >= 70) {
      setPassMap((previous) => ({ ...previous, [index]: true }))
      setFailedPron(null)
      pushToast('Your pronunciation is great!', 'success')
    } else {
      setFailedPron(index)
      pushToast('Pronunciation is not good enough, try again.', 'error')
    }
    stopRecognition()
  }

  const startPronunciation = async (index: number) => {
    if (passMap[index] || activePron !== null) return
    const target = pronWords[index].text
    setMicError(null)
    setFailedPron(null)
    setActivePron(index)
    setVolume(0)

    if (!supportsRecognition()) {
      setMicError(
        'This browser does not support speech recognition. Try again with Chrome or Edge.',
      )
      setActivePron(null)
      return
    }

    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      setMicError(
        'Could not access the microphone. Check the browser permission and try again, or skip this step.',
      )
      setActivePron(null)
      return
    }
    streamRef.current = stream

    try {
      const AudioCtor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (AudioCtor) {
        const context = new AudioCtor()
        audioCtxRef.current = context
        const source = context.createMediaStreamSource(stream)
        const analyser = context.createAnalyser()
        analyser.fftSize = 256
        source.connect(analyser)
        const data = new Uint8Array(analyser.frequencyBinCount)
        const tick = () => {
          analyser.getByteFrequencyData(data)
          let total = 0
          for (let i = 0; i < data.length; i += 1) total += data[i]
          const average = total / data.length
          setVolume(Math.min(100, Math.round((average / 128) * 100)))
          rafRef.current = window.requestAnimationFrame(tick)
        }
        tick()
      }
    } catch {
      /* ses seviyesi ölçülemezse telaffuz yine çalışır */
    }

    const recognition = createRecognition()
    if (!recognition) {
      setMicError('Could not start speech recognition. You can skip this step.')
      stopRecognition()
      return
    }
    recognitionRef.current = recognition
    recognition.lang = getSpeechLang(language.id)

    let gotResult = false
    recognition.onresult = (event) => {
      gotResult = true
      const transcript = event.results[0]?.[0]?.transcript ?? ''
      finishRecognition(index, similarityScore(target, transcript))
    }
    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setMicError('Microphone permission was denied. Grant it and try again, or skip this step.')
      } else if (event.error === 'no-speech') {
        pushToast('No sound detected, try again.', 'error')
      } else {
        setMicError('Something went wrong during speech recognition. You can try again.')
      }
      stopRecognition()
    }
    recognition.onend = () => {
      if (recTimeoutRef.current) {
        window.clearTimeout(recTimeoutRef.current)
        recTimeoutRef.current = undefined
      }
      if (!gotResult) setActivePron(null)
      releaseAudio()
      setVolume(0)
    }

    try {
      recognition.start()
    } catch {
      setMicError('Could not start speech recognition. You can skip this step.')
      stopRecognition()
      return
    }

    recTimeoutRef.current = window.setTimeout(() => {
      if (gotResult) return
      pushToast('No sound detected, try again.', 'error')
      stopRecognition()
    }, 7000)
  }

  const skipPronunciation = () => {
    const passed: Record<number, boolean> = {}
    pronWords.forEach((_, index) => {
      passed[index] = true
    })
    setPassMap(passed)
    setSkipped(true)
    setMicError(null)
    setActivePron(null)
    stopRecognition()
    pushToast('Pronunciation step skipped.', 'info')
  }

  const favorite = (key: string) => languageFavorites.includes(key)
  const toggleFavorite = (key: string) => toggleLanguageFavorite(key)
  const cjk = isCjkLanguage(language.id)

  const renderStep = () => {
    if (step === 0) {
      return (
        <>
          <div className="mt-4">
            <h2 className="text-[24px] leading-tight font-bold tracking-[-0.02em] text-[#1C2A2C]">
              Memorize
            </h2>
            <p className="mt-1 text-[12px] font-medium text-[#6B7A7B]">{lesson.slogan}</p>
          </div>
          {!ttsOk && (
            <p className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-700">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              Text-to-speech is not supported in this browser. Speaker buttons are disabled.
            </p>
          )}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {lesson.words.map((word) => {
              const key = `${favoriteBase}:w:${word.text}`
              return (
                <WordTile
                  key={word.text}
                  word={word}
                  languageId={language.id}
                  favorite={favorite(key)}
                  onFavorite={() => toggleFavorite(key)}
                  ttsOk={ttsOk}
                />
              )
            })}
          </div>
        </>
      )
    }

    if (step === 1) {
      return (
        <>
          <div className="mt-4">
            <h2 className="text-[24px] leading-tight font-bold tracking-[-0.02em] text-[#1C2A2C]">
              In Sentences
            </h2>
            <p className="mt-1 text-[12px] font-medium text-[#6B7A7B]">
              Tap the words to see their meanings.
            </p>
          </div>
          <div className="mt-4 flex flex-col gap-2.5">
            {lesson.sentences.map((sentence, index) => {
              const key = `${favoriteBase}:s:${index}`
              return (
                <div
                  key={sentence.text}
                  className="rounded-2xl border border-white/75 bg-white/80 p-3.5 shadow-[0_12px_26px_-20px_rgba(22,44,48,0.55)] backdrop-blur"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex flex-wrap ${cjk ? 'gap-x-1' : 'gap-x-1.5'} gap-y-1`}
                    >
                      {sentence.words.map((word, wordIndex) => (
                        <button
                          key={`${word.text}-${wordIndex}`}
                          type="button"
                          onClick={() => setSelectedWord(word)}
                          className={`app-press rounded-md px-0.5 text-[15px] leading-snug font-bold text-[#1C2A2C] ${
                            word.text === '。' || word.text === '、' || word.text === '？'
                              ? 'text-[#6B7A7B]'
                              : 'hover:bg-teal-50'
                          }`}
                        >
                          {word.text}
                        </button>
                      ))}
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => speak(sentence.text, language.id)}
                        disabled={!ttsOk}
                        aria-label="Listen to the sentence"
                        className="app-press flex h-6 w-6 items-center justify-center rounded-full bg-white text-teal-600 shadow-sm disabled:text-slate-300"
                      >
                        <Volume2 size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(key)}
                        aria-label={favorite(key) ? 'Remove from favorites' : 'Add to favorites'}
                        className="app-press flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm"
                      >
                        <Star
                          size={13}
                          className={
                            favorite(key) ? 'fill-amber-400 text-amber-400' : 'text-slate-400'
                          }
                        />
                      </button>
                    </div>
                  </div>
                  <p className="mt-1.5 text-[11px] font-medium italic text-[#8A9798]">
                    {sentence.reading}
                  </p>
                  <p className="mt-1 text-[12px] font-semibold text-[#42595B]">
                    {sentence.meaning}
                  </p>
                </div>
              )
            })}
          </div>
        </>
      )
    }

    if (step === 2) {
      if (quizDone) {
        return (
          <div className="mt-6 flex flex-col items-center text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
              <Sparkles size={28} />
            </span>
            <h2 className="mt-4 text-[22px] font-bold text-[#1C2A2C]">Quiz complete</h2>
            <p className="mt-1 text-3xl font-black text-teal-600">
              {score}/{quiz.length}
            </p>
            <p className="mt-2 max-w-[16rem] text-[12px] leading-relaxed text-[#6B7A7B]">
              {score === quiz.length
                ? 'Perfect! You have learned the words very well.'
                : score >= 3
                  ? 'You are doing well. Now finish the pronunciation step.'
                  : 'You may want to try again, but you can continue with pronunciation.'}
            </p>
          </div>
        )
      }

      return (
        <>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-[0.14em] text-teal-700 uppercase">
              Question {qIndex + 1}/{quiz.length}
            </span>
            <span className="text-[11px] font-semibold text-[#6B7A7B]">Correct: {score}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/80">
            <div
              className="h-full rounded-full bg-teal-600 transition-[width] duration-300"
              style={{ width: `${((qIndex + (picked ? 1 : 0)) / quiz.length) * 100}%` }}
            />
          </div>

          <div className="mt-7 flex flex-col items-center text-center">
            <p className="text-[30px] leading-tight font-black break-words text-[#1C2A2C]">
              {currentQuestion.prompt}
            </p>
            <p className="mt-1 text-[12px] font-medium italic text-[#8A9798]">
              {currentQuestion.reading}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            {currentQuestion.options.map((option) => {
              const isCorrect = option === currentQuestion.answer
              const isPicked = picked === option
              const showCorrect = picked !== null && isCorrect
              const showWrong = picked !== null && isPicked && !isCorrect
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => chooseOption(option)}
                  disabled={picked !== null}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition-colors ${
                    showCorrect
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                      : showWrong
                        ? 'border-rose-400 bg-rose-50 text-rose-700'
                        : 'border-white/75 bg-white/80 text-[#1C2A2C]'
                  }`}
                >
                  <span>{option}</span>
                  {showCorrect && <Check size={17} className="shrink-0" />}
                  {showWrong && <X size={17} className="shrink-0" />}
                </button>
              )
            })}
          </div>
        </>
      )
    }

    return (
      <>
        <div className="mt-4">
          <h2 className="text-[24px] leading-tight font-bold tracking-[-0.02em] text-[#1C2A2C]">
            Pronunciation Test
          </h2>
          <p className="mt-1 text-[12px] font-medium text-[#6B7A7B]">
            Say the word and let the system listen.
          </p>
        </div>

        {(!supportsRecognition() || micError) && (
          <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-3">
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-amber-800">
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              {micError ??
                'This browser does not support speech recognition. You can skip this step if you like.'}
            </p>
            <button
              type="button"
              onClick={skipPronunciation}
              className="app-press mt-2 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-amber-700 shadow-sm"
            >
              <SkipForward size={13} /> Skip this step
            </button>
          </div>
        )}

        <div className="mt-4 flex flex-col gap-3">
          {pronWords.map((word, index) => {
            const passed = Boolean(passMap[index])
            const active = activePron === index
            const failed = failedPron === index
            return (
              <div
                key={`${word.text}-${index}`}
                className={`relative overflow-hidden rounded-2xl border bg-white/85 p-4 transition-colors ${
                  passed
                    ? 'prono-pass border-emerald-300'
                    : failed
                      ? 'prono-fail border-rose-300'
                      : 'border-white/75'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[20px] leading-tight font-bold break-words text-[#1C2A2C]">
                      {word.text}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium italic text-[#8A9798]">
                      {word.reading}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(word.text, language.id)}
                    disabled={!ttsOk}
                    aria-label="Listen to the word"
                    className="app-press flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600 shadow-sm disabled:text-slate-300"
                  >
                    <Volume2 size={16} />
                  </button>
                </div>

                <div className="mt-3">
                  {passed ? (
                    <div className="flex items-center gap-1.5 text-[12px] font-bold text-emerald-600">
                      <Check size={15} strokeWidth={3} /> Correct pronunciation
                    </div>
                  ) : active ? (
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white">
                        <Mic size={15} />
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full transition-[width] duration-75"
                          style={{
                            width: `${Math.max(volume, 4)}%`,
                            background: 'linear-gradient(90deg, #22c55e, #eab308, #ef4444)',
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void startPronunciation(index)}
                      className="app-press flex items-center gap-1.5 rounded-full bg-teal-600 px-4 py-2 text-[12px] font-bold text-white shadow-sm"
                    >
                      <Mic size={14} /> Pronounce
                    </button>
                  )}
                  {failed && (
                    <p className="mt-2 flex items-center gap-1 text-[11px] font-medium text-rose-600">
                      <RotateCcw size={12} /> You can try again.
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {allPassed && (
          <p className="mt-4 text-center text-[12px] font-semibold text-emerald-600">
            {skipped ? 'Step skipped. You can finish the lesson.' : 'All words complete!'}
          </p>
        )}

        {!allPassed && (
          <button
            type="button"
            onClick={skipPronunciation}
            className="app-press mx-auto mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-[#8A9798]"
          >
            <SkipForward size={12} /> Skip this step
          </button>
        )}
      </>
    )
  }

  const footer = () => {
    if (step === 0) {
      return <PrimaryButton onClick={() => setStep(1)}>Continue</PrimaryButton>
    }
    if (step === 1) {
      return <PrimaryButton onClick={() => setStep(2)}>Go to Quiz</PrimaryButton>
    }
    if (step === 2) {
      if (quizDone) {
        return <PrimaryButton onClick={() => setStep(3)}>Go to Pronunciation</PrimaryButton>
      }
      if (picked) {
        return (
          <PrimaryButton onClick={nextQuestion}>
            <span className="flex items-center justify-center gap-1.5">
              {qIndex + 1 >= quiz.length ? 'See Results' : 'Next'}
              <ArrowRight size={16} />
            </span>
          </PrimaryButton>
        )
      }
      return (
        <p className="pb-1 text-center text-[12px] font-semibold text-[#8A9798]">
          Choose an option to continue
        </p>
      )
    }
    if (allPassed) {
      return <PrimaryButton onClick={onComplete}>Finish</PrimaryButton>
    }
    return null
  }

  return (
    <Portal>
      <div className="absolute inset-0 z-[80] flex flex-col bg-gradient-to-b from-[#f6f5f1] to-[#eef1ef]">
        <header className="shrink-0 px-5 pt-[calc(1rem+env(safe-area-inset-top))] pb-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              aria-label="Exit lesson"
              className="app-press flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-[#42595B] shadow-sm"
            >
              <X size={18} />
            </button>
            <div className="min-w-0 text-right">
              <p className="text-[9px] font-semibold tracking-[0.18em] text-[#8A9798] uppercase">
                Lesson
              </p>
              <p className="truncate text-[12px] font-bold text-[#1C2A2C]">{nodeTitle}</p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5">
            {STEP_LABELS.map((label, index) => {
              const active = step === index
              const done = step > index
              return (
                <div key={label} className="flex items-center gap-1.5">
                  <span
                    className={`flex items-center gap-1 text-[10px] font-semibold tracking-wide ${
                      active ? 'text-teal-700' : done ? 'text-emerald-600' : 'text-[#A7B1B1]'
                    }`}
                  >
                    {done && <Check size={10} strokeWidth={3} />}
                    {label}
                  </span>
                  {index < STEP_LABELS.length - 1 && (
                    <span className="text-[10px] text-[#C6CDCD]">·</span>
                  )}
                </div>
              )
            })}
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4">
          {renderStep()}
        </div>

        <footer className="shrink-0 border-t border-white/60 bg-white/55 px-5 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur">
          {footer()}
        </footer>

        {selectedWord && (
          <div
            className="absolute inset-0 z-30 flex items-center justify-center bg-slate-900/25 px-9 backdrop-blur-[2px]"
            onClick={() => setSelectedWord(null)}
          >
            <div
              className="glass glass--card w-full max-w-[260px] p-4"
              onClick={(event) => event.stopPropagation()}
            >
              <p className="text-[18px] font-bold break-words text-[#1C2A2C]">
                {selectedWord.text}
              </p>
              <p className="mt-1 text-[11px] font-medium italic text-[#8A9798]">
                {selectedWord.reading}
              </p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-[13px] font-semibold text-[#42595B]">{selectedWord.meaning}</p>
                <button
                  type="button"
                  onClick={() => speak(selectedWord.text, language.id)}
                  disabled={!ttsOk}
                  aria-label="Listen to the word"
                  className="app-press flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-teal-600 shadow-sm disabled:text-slate-300"
                >
                  <Volume2 size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {toast && (
          <div className="pointer-events-none absolute inset-x-4 top-[calc(5.5rem+env(safe-area-inset-top))] z-40">
            <div
              className={`rounded-2xl px-4 py-2.5 text-[12px] font-semibold shadow-lg ${
                toast.type === 'success'
                  ? 'bg-emerald-600 text-white'
                  : toast.type === 'error'
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-800 text-white'
              }`}
            >
              {toast.message}
            </div>
          </div>
        )}
      </div>
    </Portal>
  )
}
