import { useEffect, useRef, useState } from 'react'
import { Award, Check, Mic, RotateCcw, Send, X } from 'lucide-react'
import type { LanguageTheme } from '../config/themes'
import {
  activityByKey,
  AI_FLOWS,
  buildFeedback,
  DAILY_ACTIVITIES,
  PRACTICE_BADGE,
  type PracticeFeedback,
} from '../mock/language'
import { useAppStore } from '../store/useAppStore'
import { BadgeCircle } from './Roadmap'

type ChatMessage =
  | { id: number; role: 'ai'; speaker: string; text: string; tr: string }
  | { id: number; role: 'user'; text: string; feedback: PracticeFeedback }

export default function AIPractice({
  theme,
  activityKey,
  onActivityChange,
}: {
  theme: LanguageTheme
  activityKey: string
  onActivityChange: (key: string) => void
}) {
  const addLanguageXp = useAppStore((s) => s.addLanguageXp)
  const addBadge = useAppStore((s) => s.addBadge)
  const showBanner = useAppStore((s) => s.showBanner)

  const activity = activityByKey(activityKey)
  const flow = AI_FLOWS[activity.key] ?? AI_FLOWS.genel

  const counter = useRef(1)
  const awarded = useRef(false)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const timers = useRef<number[]>([])

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { id: 0, role: 'ai', speaker: flow[0].speaker, text: flow[0].text, tr: flow[0].tr },
  ])
  const [aiIndex, setAiIndex] = useState(0)
  const [typing, setTyping] = useState(false)
  const [finished, setFinished] = useState(false)
  const [input, setInput] = useState('')
  const [recording, setRecording] = useState(false)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, typing, finished])

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  const finish = () => {
    if (awarded.current) return
    awarded.current = true
    setFinished(true)
    addLanguageXp(40)
    addBadge(PRACTICE_BADGE)
    showBanner('Practice complete · XP +40 · You earned the Practice Champion badge', 'success')
  }

  const send = (raw: string) => {
    const text = raw.trim()
    if (!text || typing || finished || aiIndex >= flow.length - 1) return
    const feedback = buildFeedback(text, activity.key)
    setMessages((prev) => [...prev, { id: counter.current++, role: 'user', text, feedback }])
    setInput('')

    const nextAi = aiIndex + 1
    if (nextAi < flow.length) {
      setTyping(true)
      const timer = window.setTimeout(() => {
        const line = flow[nextAi]
        setMessages((prev) => [
          ...prev,
          { id: counter.current++, role: 'ai', speaker: line.speaker, text: line.text, tr: line.tr },
        ])
        setAiIndex(nextAi)
        setTyping(false)
        if (nextAi === flow.length - 1) {
          const endTimer = window.setTimeout(finish, 900)
          timers.current.push(endTimer)
        }
      }, 1100)
      timers.current.push(timer)
    }
  }

  const stopRecording = () => {
    if (!recording) return
    setRecording(false)
    setInput((prev) => (prev ? `${prev} ${activity.micSample}` : activity.micSample))
    showBanner('Microphone demo: your sentence was transcribed', 'info')
  }

  const reset = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer))
    timers.current = []
    awarded.current = false
    counter.current = 1
    setMessages([{ id: 0, role: 'ai', speaker: flow[0].speaker, text: flow[0].text, tr: flow[0].tr }])
    setAiIndex(0)
    setTyping(false)
    setFinished(false)
    setInput('')
    setRecording(false)
  }

  const feedbacks = messages.filter(
    (message): message is Extract<ChatMessage, { role: 'user' }> => message.role === 'user',
  )
  const avgScore =
    feedbacks.length > 0
      ? Math.round(feedbacks.reduce((total, item) => total + item.feedback.pronunciation, 0) / feedbacks.length)
      : 0

  return (
    <div className="space-y-3">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {DAILY_ACTIVITIES.map((item) => (
          <button
            key={item.key}
            onClick={() => onActivityChange(item.key)}
            className="flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium"
            style={{
              backgroundColor: item.key === activity.key ? `${theme.primary}12` : 'white',
              borderColor: item.key === activity.key ? theme.primary : '#e2e8f0',
              color: item.key === activity.key ? theme.primary : '#475569',
            }}
          >
            <span>{item.emoji}</span>
            {item.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{ backgroundColor: `${theme.primary}0d` }}
        >
          <div className="flex items-center gap-2">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-full text-base text-white"
              style={{ backgroundColor: theme.primary }}
            >
              {activity.emoji}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Roleplay · {activity.partner}</p>
              <p className="text-[11px] text-slate-500">Mock AI practice room</p>
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Online
          </span>
        </div>

        <div ref={scrollRef} className="max-h-[380px] space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((message) =>
            message.role === 'ai' ? (
              <div key={message.id} className="flex items-end gap-2">
                <div
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs text-white"
                  style={{ backgroundColor: theme.primary }}
                >
                  {activity.emoji}
                </div>
                <div className="max-w-[84%]">
                  <div className="rounded-2xl rounded-bl-md border border-slate-100 bg-slate-50 px-3.5 py-2.5">
                    <p className="text-sm font-medium leading-snug text-slate-800">{message.text}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{message.tr}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div key={message.id} className="space-y-2">
                <div className="flex justify-end">
                  <div
                    className="max-w-[84%] rounded-2xl rounded-br-md px-3.5 py-2.5 text-sm font-medium text-white"
                    style={{ backgroundColor: theme.primary }}
                  >
                    {message.text}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-white ${
                        message.feedback.grammarOk ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    >
                      {message.feedback.grammarOk ? <Check size={12} /> : <X size={12} />}
                    </span>
                    <p className="text-[11px] font-semibold text-slate-700">
                      Grammar {message.feedback.grammarOk ? 'correct' : 'needs fixing'}
                    </p>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">{message.feedback.grammarNote}</p>
                  <p className="mt-1 rounded-lg bg-slate-50 px-2 py-1 text-[11px] italic text-slate-600">
                    Correction: {message.feedback.correction}
                  </p>

                  <div className="mt-2.5">
                    <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500">
                      <span>Pronunciation</span>
                      <span style={{ color: theme.primary }}>{message.feedback.pronunciation}/100</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${message.feedback.pronunciation}%`,
                          backgroundColor: theme.primary,
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-2 flex items-start gap-1.5 text-[11px] text-slate-500">
                    <span className="font-semibold text-slate-600">Structure:</span>
                    {message.feedback.structure}
                  </div>
                  <div className="mt-1.5 rounded-xl px-2.5 py-2" style={{ backgroundColor: `${theme.primary}0d` }}>
                    <p className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: theme.primary }}>
                      More natural
                    </p>
                    <p className="text-[11px] italic text-slate-700">{message.feedback.natural}</p>
                  </div>
                </div>
              </div>
            ),
          )}

          {typing && (
            <div className="flex items-end gap-2">
              <div
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs text-white"
                style={{ backgroundColor: theme.primary }}
              >
                {activity.emoji}
              </div>
              <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-slate-100 bg-slate-50 px-3.5 py-3">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400"
                    style={{ animationDelay: `${dot * 120}ms` }}
                  />
                ))}
              </div>
            </div>
          )}

          {finished && (
            <div
              className="rounded-2xl border p-4 text-center"
              style={{ borderColor: `${theme.primary}33`, backgroundColor: `${theme.primary}0a` }}
            >
              <div className="flex justify-center">
                <BadgeCircle badge={PRACTICE_BADGE} size={58} />
              </div>
              <p className="mt-2 text-sm font-bold text-slate-800">Practice complete!</p>
              <p className="text-[11px] text-slate-500">XP +40 · You earned the {PRACTICE_BADGE.name} badge</p>
              <div className="mt-2 flex items-center justify-center gap-3 text-[11px] font-semibold text-slate-600">
                <span className="flex items-center gap-1">
                  <Award size={13} style={{ color: theme.primary }} /> Average pronunciation {avgScore}/100
                </span>
                <span>{feedbacks.length} answers</span>
              </div>
              <button
                onClick={reset}
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[11px] font-semibold text-slate-600 shadow-sm"
              >
                <RotateCcw size={13} /> Practice again
              </button>
            </div>
          )}
        </div>

        {!finished && (
          <div className="border-t border-slate-100 p-3">
            {recording && (
              <div className="mb-2 flex items-center justify-center gap-1.5 rounded-xl bg-rose-50 py-2">
                <span className="text-[11px] font-medium text-rose-600">Listening</span>
                {[10, 18, 26, 16, 8].map((height, index) => (
                  <span
                    key={index}
                    className="w-1 animate-bounce rounded-full bg-rose-500"
                    style={{ height, animationDelay: `${index * 90}ms` }}
                  />
                ))}
                <span className="text-[11px] text-rose-500">release to transcribe</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <button
                onPointerDown={() => setRecording(true)}
                onPointerUp={stopRecording}
                onPointerLeave={stopRecording}
                onPointerCancel={stopRecording}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm ${
                  recording ? 'bg-rose-500' : ''
                }`}
                style={recording ? undefined : { backgroundColor: theme.secondary }}
              >
                <Mic size={17} />
              </button>
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') send(input)
                }}
                disabled={typing}
                placeholder={`Practice with ${activity.partner}...`}
                className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-300 disabled:opacity-60"
              />
              <button
                onClick={() => send(input)}
                disabled={!input.trim() || typing}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm disabled:opacity-40"
                style={{ backgroundColor: theme.primary }}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
