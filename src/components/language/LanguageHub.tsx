import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BookOpen, Map, Users, type LucideIcon } from 'lucide-react'
import {
  type LanguageOption,
  type LanguageStage,
} from '../../config/languages'
import LanguageHeader from './LanguageHeader'
import PocketGuideTab from './PocketGuideTab'
import RoadmapTab from './RoadmapTab'

type LanguageHubProps = {
  language: LanguageOption
  stage: LanguageStage
  onChangeLanguage: () => void
}

type TabId = 'roadmap' | 'pocket' | 'group' | 'goal'

type Tab = {
  id: TabId
  label: string
  icon: LucideIcon
  title: string
  description: string
  soon: boolean
}

function TrophyIcon({ size = 18, strokeWidth = 1.8 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 4h12v4a6 6 0 0 1-12 0V4Z" />
      <path d="M6 6H4a2 2 0 0 0 0 4h2" />
      <path d="M18 6h2a2 2 0 0 1 0 4h-2" />
      <path d="M12 14v3" />
      <path d="M10 17h4" />
      <path d="M8 21h8" />
    </svg>
  )
}

const TABS: Tab[] = [
  {
    id: 'roadmap',
    label: 'Roadmap',
    icon: Map,
    title: 'Roadmap',
    description:
      'A step-by-step map of your language journey will appear here in the next step. Word groups, nodes and progress will live in this area.',
    soon: false,
  },
  {
    id: 'pocket',
    label: 'Pocket Guide',
    icon: BookOpen,
    title: 'Pocket Guide',
    description:
      'Useful phrases for your trip, short dialogues and pronunciation cards will appear here in the next step.',
    soon: false,
  },
  {
    id: 'group',
    label: 'Practice',
    icon: Users,
    title: 'Group',
    description:
      'Practicing with other travelers and joining language groups will appear here.',
    soon: true,
  },
  {
    id: 'goal',
    label: 'Goal',
    icon: TrophyIcon as unknown as LucideIcon,
    title: 'Goal',
    description:
      'Setting language goals and placing bets on Solana will appear here.',
    soon: true,
  },
]

const SVG_PROPS = {
  fill: 'none',
  stroke: '#7C6FD6',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

const ARTWORK: Record<string, ReactNode> = {
  en: (
    <svg viewBox="0 0 320 240" className="h-auto w-full" {...SVG_PROPS}>
      <path d="M150 74V212M190 74V212M146 96h48M146 118h48M146 140h48M146 162h48" />
      <path d="M150 74l20-40 20 40M166 26V14M170 14h0" />
      <circle cx="170" cy="96" r="15" />
      <path d="M170 96V88M170 96l7 5" />
      <path d="M120 176h100v36H120zM108 212h124" />
      <path d="M128 176v36M144 176v36M160 176v36M176 176v36M192 176v36M208 176v36" />
      <path d="M18 212v-54h34v54M52 180h20v32M72 212v-40h36v40" />
      <path d="M108 212v-22h12v22M228 212v-30h24v30M252 212v-44h30v44M282 212v-26h22v26" />
      <path d="M252 168h30M260 156v12M274 156v12" />
      <circle cx="262" cy="128" r="30" />
      <path d="M262 98v60M232 128h60M241 107l42 42M283 107l-42 42M262 98v-20M244 212l18-54 18 54" />
    </svg>
  ),
  ja: (
    <svg viewBox="0 0 320 240" className="h-auto w-full" {...SVG_PROPS}>
      <path d="M64 92c40-14 152-14 192 0M72 104c38-10 138-10 176 0" />
      <path d="M86 104l-8 108M234 104l8 108M110 110v102M210 110v102" />
      <path d="M64 92c24-8 40-26 48-40M256 92c-24-8-40-26-48-40" />
      <path d="M86 146h154M110 168h106" />
      <path d="M246 30c18 10 32 26 48 30M258 44c8 10 20 16 34 16M252 58c-2 12 2 24 10 32" />
      <path d="M270 22l4 6 7-1-3 6 4 6-7-1-4 6-1-7-7-3 6-4z" />
      <path d="M292 60l4 6 7-1-3 6 4 6-7-1-4 6-1-7-7-3 6-4z" />
      <path d="M254 82l4 6 7-1-3 6 4 6-7-1-4 6-1-7-7-3 6-4z" />
      <path d="M22 212h276" />
    </svg>
  ),
  fr: (
    <svg viewBox="0 0 320 240" className="h-auto w-full" {...SVG_PROPS}>
      <path d="M160 34l-8 26M160 34l8 26M152 60h16M152 60l-14 40M168 60l14 40" />
      <path d="M150 60h20M138 100h44M144 100l-10 30M176 100l10 30" />
      <path d="M134 130h52M128 130h64M134 130l-18 46M186 130l18 46" />
      <path d="M116 176h88M108 200h104M160 130v82" />
      <path d="M148 160h24M140 180h40M132 200h56" />
      <path d="M116 176c8 10 18 18 28 24M204 176c-8 10-18 18-28 24" />
      <path d="M22 212h276M42 212v-26h28v26M70 198h18v14M92 212v-38h26v38" />
    </svg>
  ),
  es: (
    <svg viewBox="0 0 320 240" className="h-auto w-full" {...SVG_PROPS}>
      <path d="M112 212V78M104 78h16M108 78V64M108 64l8-14M126 212V96M120 96h12" />
      <path d="M146 212V60M138 60h16M142 60V40M142 40l4-10M212 212V60M204 60h16M208 60V40M208 40l4-10" />
      <path d="M178 212V86M170 86h16M174 86V62M174 62l4-12" />
      <path d="M232 212V96M226 96h12M229 96V76M229 76l3-10M258 212V88M252 88h12" />
      <path d="M94 212h188M84 212h208" />
      <path d="M112 120c16 10 28 10 44 0M126 150c14 8 26 8 40 0M174 140c10 8 22 8 34 0M204 120c12 8 26 8 40 0" />
      <path d="M112 212v-24c10-20 22-30 34-30M126 212v-20c8-16 18-24 28-24M178 212v-34c8-14 18-22 30-22M212 212v-24c8-16 18-26 30-26" />
      <path d="M146 212v-40c8-16 20-26 30-10M232 212v-40c8-14 18-22 26-6" />
      <path d="M22 212h62M278 212h20M36 196h24M282 188h14" />
    </svg>
  ),
}

function resolveArtKey(language: LanguageOption) {
  const key = `${language.id} ${language.name}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
  if (key.includes('ingiliz') || key.includes('english') || key === 'en') return 'en'
  if (key.includes('japon') || key.includes('japanese') || key === 'ja') return 'ja'
  if (key.includes('frans') || key.includes('french') || key === 'fr') return 'fr'
  if (key.includes('ispanyol') || key.includes('spanish') || key === 'es') return 'es'
  return null
}

function LanguageBackdrop({ language }: { language: LanguageOption }) {
  const artKey = resolveArtKey(language)
  if (!artKey) return null
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute"
        style={{
          right: '-24px',
          bottom: '90px',
          width: '70%',
          transform: 'rotate(-4deg)',
          transformOrigin: 'center',
          opacity: 0.1,
        }}
      >
        {ARTWORK[artKey]}
      </div>
    </div>
  )
}


export default function LanguageHub({
  language,
  stage,
  onChangeLanguage,
}: LanguageHubProps) {
  const [tab, setTab] = useState<TabId>('roadmap')
  const activeTab = TABS.find((item) => item.id === tab) ?? TABS[0]
  const activeIndex = TABS.findIndex((item) => item.id === tab)
  const ActiveIcon = activeTab.icon
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 })
  }, [tab])

  return (
    <div
      className="relative flex h-full flex-col overflow-hidden"
      style={{ background: '#14205a' }}
    >
      <LanguageBackdrop language={language} />
      <div
        className="relative z-[1] flex-none overflow-hidden"
        style={{ height: '190px', background: '#14205a' }}
      >
        <div style={{ height: '100%' }}>
          <LanguageHeader language={language} stage={stage} onChange={onChangeLanguage} />
        </div>
      </div>

      <div
        className="relative z-[4] -mt-[44px] flex flex-1 flex-col overflow-hidden rounded-t-[36px]"
        style={{
          minHeight: 0,
          background: 'linear-gradient(180deg, #f6f8ff, #eef3ff)',
          boxShadow: '0 -6px 20px rgba(20,32,90,.18)',
        }}
      >
        <div className="mx-3.5 mt-3.5 flex-none">
        <div
          role="tablist"
          aria-label="Language menu tabs"
          className="liquid-tabs flex items-stretch gap-1 rounded-[24px] p-2"
        >
          {TABS.map(({ id, label, icon: TabIcon }, index) => {
            const active = tab === id
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-label={label}
                aria-selected={active}
                onClick={() => setTab(id)}
                className={`app-press relative flex min-h-[48px] min-w-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-[18px] px-1 py-2 transition-colors ${
                  active
                    ? 'border border-[rgba(255,255,255,0.7)] bg-[rgba(26,143,168,0.16)] text-[#1A8FA8]'
                    : 'border border-transparent bg-transparent text-[#6B7A7B]'
                }`}
                style={
                  active
                    ? {
                        WebkitBackdropFilter: 'blur(10px) saturate(160%)',
                        backdropFilter: 'blur(10px) saturate(160%)',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.7)',
                      }
                    : undefined
                }
              >
                <TabIcon size={18} strokeWidth={active ? 2 : 1.75} />
                <span className="text-[11px] leading-none font-medium">{label}</span>
                <span
                  aria-hidden="true"
                  className={`h-[3px] w-7 rounded-full ${
                    active ? 'bg-[#1A8FA8]' : 'bg-transparent'
                  }`}
                />
                {index < TABS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 rounded-full transition-opacity duration-200"
                    style={{
                      width: '1px',
                      height: '45%',
                      background: 'rgba(107,112,136,0.35)',
                      opacity:
                        activeIndex === index || activeIndex === index + 1 ? 0 : 1,
                    }}
                  />
                )}
              </button>
            )
          })}
        </div>
        </div>

        <div
          ref={contentRef}
          tabIndex={0}
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3.5 outline-none"
          style={{ paddingBottom: '120px', scrollbarWidth: 'none' }}
        >
        <main className="pt-4">
        {tab === 'roadmap' ? (
          <RoadmapTab language={language} />
        ) : tab === 'pocket' ? (
          <PocketGuideTab languageId={language.id} />
        ) : (
          <div className="glass glass--card mt-4 flex flex-col items-center px-6 py-12 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/65 text-[#0E7C86] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              <ActiveIcon size={28} strokeWidth={1.6} />
            </span>
            <p className="mt-4 text-sm font-semibold text-[#1C2A2C]">
              This section is coming soon
            </p>
            <p className="mt-1.5 max-w-[16rem] text-xs leading-relaxed text-[#6B7A7B]">
              {activeTab.description}
            </p>
          </div>
        )}
      </main>
      </div>
      </div>
    </div>
  )
}
