import { useState } from 'react'
import { Languages } from 'lucide-react'
import {
  LANGUAGE_STAGES,
  type LanguageOption,
  type LanguageStage,
} from '../../config/languages'
import ScreenBackground from './ScreenBackground'
import BackButton from './BackButton'
import PrimaryButton from './PrimaryButton'
import '../../styles/pyramid.css'

type LevelPickerProps = {
  language: LanguageOption
  onBack: () => void
  onContinue: (stage: LanguageStage) => void
}

const LAYER_HEIGHTS = [84, 94, 104]
const LAYER_GAP = 8
const PYRAMID_HEIGHT =
  LAYER_HEIGHTS.reduce((sum, height) => sum + height, 0) +
  LAYER_GAP * (LAYER_HEIGHTS.length - 1)

const TOP_HALF_WIDTH = 22.5
const BASE_HALF_WIDTH = 50

const LAYER_DESCRIPTIONS: Record<string, string> = {
  'From Scratch': 'Basic words and phrases',
  'Beginner': 'Simple everyday conversations',
  'Intermediate': 'Comfortable travel communication',
}

const getLayerDescription = (title: string, index: number) =>
  LAYER_DESCRIPTIONS[title] ?? Object.values(LAYER_DESCRIPTIONS)[index] ?? ''

const layerClip = (index: number) => {
  const y1 =
    LAYER_HEIGHTS.slice(0, index).reduce((sum, height) => sum + height, 0) +
    LAYER_GAP * index
  const y2 = y1 + LAYER_HEIGHTS[index]
  const leftAt = (y: number) =>
    50 - (TOP_HALF_WIDTH + (y / PYRAMID_HEIGHT) * (BASE_HALF_WIDTH - TOP_HALF_WIDTH))
  const topLeft = leftAt(y1)
  const bottomLeft = leftAt(y2)
  return `polygon(${topLeft}% 0%, ${100 - topLeft}% 0%, ${100 - bottomLeft}% 100%, ${bottomLeft}% 100%)`
}

export default function LevelPicker({ language, onBack, onContinue }: LevelPickerProps) {
  const [selected, setSelected] = useState<LanguageStage | null>(null)
  const orderedStages = [...LANGUAGE_STAGES].reverse()
  const selectedIndex =
    selected === null
      ? orderedStages.length
      : orderedStages.findIndex((stage) => stage.stage === selected)

  const selectLayer = (index: number) => {
    const nextIndex = index >= selectedIndex ? index + 1 : index
    setSelected(
      nextIndex < orderedStages.length ? orderedStages[nextIndex].stage : null,
    )
  }

  return (
    <div
      className="relative flex h-full min-h-0 flex-col overflow-hidden text-white"
      style={{ background: 'var(--bg)' }}
    >
      <ScreenBackground />

      <div className="relative z-10 flex h-full min-h-0 flex-col">
        <header className="shrink-0 px-5 pt-[calc(var(--safe-top)+0.5rem)]">
          <BackButton onClick={onBack} />
          <div className="h-11 w-11" aria-hidden="true" />

          <span className="glass-chip mt-6 gap-1.5">
            <Languages size={14} strokeWidth={1.9} />
            {language.name}
          </span>

          <h1 className="screen-title mt-3 text-white">What is your level?</h1>
          <p className="screen-subtitle mt-2">
            Choose your level and we will tailor the course to you.
          </p>
        </header>

        <div
          tabIndex={0}
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-[28px] pb-4 pt-5 outline-none"
        >
          <div className="flex min-h-full flex-col items-center justify-center py-3">
            <div className="flex w-full flex-col items-center" style={{ gap: LAYER_GAP }}>
              {orderedStages.map((stage, index) => {
                const isSelected = selected !== null && index >= selectedIndex
                return (
                  <div
                    key={stage.stage}
                    className="w-full shrink-0"
                    style={{
                      height: LAYER_HEIGHTS[index],
                      filter: isSelected
                        ? 'drop-shadow(0 0 4px rgba(139,92,246,0.12)) drop-shadow(0 0 1px rgba(255,255,255,0.25))'
                        : 'drop-shadow(0 10px 16px rgba(15,23,42,0.10)) drop-shadow(0 0 1px rgba(255,255,255,0.25))',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => selectLayer(index)}
                      aria-pressed={isSelected}
                      aria-label={`${stage.label}: ${stage.title}`}
                      className={`glass-chip pyramid-layer app-press relative flex h-full w-full flex-col items-center justify-center text-center outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      style={{
                        borderRadius: 0,
                        whiteSpace: 'nowrap',
                        padding: '0 12px',
                        clipPath: layerClip(index),
                      }}
                    >
                      <span className="text-[15px] font-semibold leading-none">
                        {stage.title}
                      </span>
                      <span
                        className="mt-[2px] text-[12px] font-normal leading-none"
                        style={{
                          color: isSelected
                            ? 'rgba(255,255,255,0.75)'
                            : 'rgba(255,255,255,0.6)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {getLayerDescription(stage.title, index)}
                      </span>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div
          className="shrink-0 px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-4"
          style={{
            background:
              'linear-gradient(to top, var(--bg) 0%, rgba(7,6,15,0.72) 55%, rgba(7,6,15,0) 100%)',
          }}
        >
          <PrimaryButton
            label="Start learning"
            onClick={() => selected && onContinue(selected)}
            disabled={selected === null}
          />
        </div>
      </div>
    </div>
  )
}
