import { getSpeechLang } from '../mock/roadmap'

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export function speak(text: string, languageId: string): boolean {
  if (!canSpeak()) return false
  try {
    const synth = window.speechSynthesis
    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    const lang = getSpeechLang(languageId)
    utterance.lang = lang
    utterance.rate = 0.9
    const voices = synth.getVoices()
    const match =
      voices.find((voice) => voice.lang === lang) ??
      voices.find((voice) => voice.lang.slice(0, 2) === lang.slice(0, 2))
    if (match) utterance.voice = match
    synth.speak(utterance)
    return true
  } catch {
    return false
  }
}

type RecognitionResultLike = {
  results: {
    length: number
    [index: number]: {
      [index: number]: { transcript: string }
    }
  }
}

type RecognitionErrorLike = { error: string }

export type SpeechRecognitionLike = {
  lang: string
  interimResults: boolean
  continuous: boolean
  maxAlternatives: number
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((event: RecognitionResultLike) => void) | null
  onerror: ((event: RecognitionErrorLike) => void) | null
  onend: (() => void) | null
  onstart: (() => void) | null
}

type RecognitionCtor = new () => SpeechRecognitionLike

export function supportsRecognition(): boolean {
  if (typeof window === 'undefined') return false
  const holder = window as unknown as {
    SpeechRecognition?: RecognitionCtor
    webkitSpeechRecognition?: RecognitionCtor
  }
  return Boolean(holder.SpeechRecognition ?? holder.webkitSpeechRecognition)
}

export function createRecognition(): SpeechRecognitionLike | null {
  if (typeof window === 'undefined') return null
  const holder = window as unknown as {
    SpeechRecognition?: RecognitionCtor
    webkitSpeechRecognition?: RecognitionCtor
  }
  const Ctor = holder.SpeechRecognition ?? holder.webkitSpeechRecognition
  if (!Ctor) return null
  const recognition = new Ctor()
  recognition.interimResults = false
  recognition.continuous = false
  recognition.maxAlternatives = 1
  return recognition
}

export function normalizeSpeech(text: string): string {
  return text
    .toLocaleLowerCase('en-US')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]/gu, '')
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  if (!a.length) return b.length
  if (!b.length) return a.length
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index)
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i]
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      current[j] = Math.min(current[j - 1] + 1, previous[j] + 1, previous[j - 1] + cost)
    }
    previous = current
  }
  return previous[b.length]
}

export function similarityScore(target: string, spoken: string): number {
  const a = normalizeSpeech(target)
  const b = normalizeSpeech(spoken)
  if (!a.length) return 0
  if (!b.length) return 0
  const distance = levenshtein(a, b)
  return Math.max(0, Math.round((1 - distance / Math.max(a.length, b.length)) * 100))
}
