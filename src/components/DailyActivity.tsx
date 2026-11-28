import { useState } from 'react'
import { ArrowRight, Info, Send, Sparkles, Volume2 } from 'lucide-react'
import type { LanguageTheme } from '../config/themes'
import {
  DAILY_ACTIVITIES,
  FALLBACK_ACTIVITY,
  findDailyActivity,
  type DailyActivity as DailyScenario,
} from '../mock/language'
import { useAppStore } from '../store/useAppStore'

export default function DailyActivity({
  theme,
  onPractice,
}: {
  theme: LanguageTheme
  onPractice: (key: string) => void
}) {
  const showBanner = useAppStore((s) => s.showBanner)
  const [input, setInput] = useState('')
  const [result, setResult] = useState<DailyScenario | null>(null)

  const run = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) return
    setInput(trimmed)
    const scenario = findDailyActivity(trimmed)
    setResult(scenario)
    showBanner(
      scenario.key === 'genel' ? 'General practice template ready' : `${scenario.title} scenario ready`,
      'info',
    )
  }

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-xl text-base"
            style={{ backgroundColor: `${theme.primary}14` }}
          >
            🗓️
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">Daily activity</h2>
            <p className="text-[11px] text-slate-500">What are you doing today?</p>
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') run(input)
            }}
            placeholder="E.g. I will order water at the restaurant"
            className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-300"
          />
          <button
            onClick={() => run(input)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm disabled:opacity-40"
            style={{ backgroundColor: theme.primary }}
            disabled={!input.trim()}
          >
            <Send size={17} />
          </button>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {DAILY_ACTIVITIES.map((activity) => (
            <button
              key={activity.key}
              onClick={() => run(activity.chip)}
              className="flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium"
              style={{
                backgroundColor: result?.key === activity.key ? `${theme.primary}12` : 'white',
                borderColor: result?.key === activity.key ? theme.primary : '#e2e8f0',
                color: result?.key === activity.key ? theme.primary : '#475569',
              }}
            >
              <span>{activity.emoji}</span>
              {activity.chip}
            </button>
          ))}
        </div>
      </div>

      {result ? (
        <div className="space-y-3">
          <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {result.key === 'genel' ? 'General template' : 'Mock scenario result'}
                </p>
                <h3 className="mt-0.5 text-base font-bold text-slate-900">
                  {result.emoji} {result.title}
                </h3>
              </div>
              <Sparkles size={18} style={{ color: theme.primary }} />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">{result.intro}</p>

            <div className="mt-3 space-y-2">
              {result.dialogue.map((line, index) => (
                <div key={index} className="rounded-2xl bg-slate-50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wide" style={{ color: theme.primary }}>
                      {line.speaker}
                    </span>
                    <button
                      onClick={() => showBanner(`Demo pronunciation: “${line.text}”`, 'info')}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm"
                    >
                      <Volume2 size={12} />
                    </button>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-800">{line.text}</p>
                  <p className="text-xs text-slate-500">{line.tr}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              How to answer naturally?
            </p>
            <div className="mt-2 space-y-2.5">
              {result.options.map((option) => (
                <div key={option.text} className="rounded-2xl border border-slate-100 p-3">
                  <p className="text-sm font-bold text-slate-800">{option.text}</p>
                  <p className="text-[11px] text-slate-500">{option.meaning}</p>
                  <div className="mt-2 rounded-xl px-3 py-2" style={{ backgroundColor: `${theme.primary}0d` }}>
                    <p className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: theme.primary }}>
                      Natural answer
                    </p>
                    <p className="text-xs font-medium text-slate-700">{option.reply}</p>
                    <p className="text-[11px] text-slate-500">{option.replyTr}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 rounded-3xl border border-amber-200 bg-amber-50 p-4">
            <Info size={18} className="mt-0.5 shrink-0 text-amber-600" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-700">Cultural note</p>
              <p className="mt-0.5 text-xs leading-relaxed text-amber-900">{result.culturalNote}</p>
            </div>
          </div>

          <button
            onClick={() => onPractice(result.key)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold text-white shadow-sm"
            style={{ backgroundColor: theme.primary }}
          >
            Practice this with AI
            <ArrowRight size={16} />
          </button>
        </div>
      ) : (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 px-5 py-8 text-center">
          <p className="text-3xl">💬</p>
          <p className="mt-2 text-sm font-semibold text-slate-600">Choose or type your scenario</p>
          <p className="mt-1 text-xs text-slate-400">
            {FALLBACK_ACTIVITY.intro}
          </p>
        </div>
      )}
    </div>
  )
}
