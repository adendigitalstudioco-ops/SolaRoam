import { useState } from 'react'
import { Bell, Plane } from 'lucide-react'
import Icon, { type IconName } from '../components/Icon'
import NotificationsScreen from './NotificationsScreen'
import ExperiencesTab from '../components/experiences/ExperiencesTab'
import ReservationsTab from '../components/plans/ReservationsTab'
import TodosTab from '../components/plans/TodosTab'
import WishlistTab from '../components/plans/WishlistTab'

type TabId = 'yapilacaklar' | 'rezervasyonlar' | 'istek' | 'deneyimler'

const TABS: { id: TabId; label: string; icon: IconName }[] = [
  { id: 'yapilacaklar', label: 'To-Dos', icon: 'check' },
  { id: 'rezervasyonlar', label: 'Reservations', icon: 'ticket' },
  { id: 'istek', label: 'Wishlist', icon: 'heart' },
  { id: 'deneyimler', label: 'Experiences', icon: 'sparkles' },
]

const SEPARATOR_COUNT = TABS.length - 1

export default function Plans() {
  const [tab, setTab] = useState<TabId>('yapilacaklar')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const activeIndex = TABS.findIndex((item) => item.id === tab)

  return (
    <section className="relative flex w-full min-w-0 max-w-full min-h-full flex-col overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 min-h-[100dvh] overflow-hidden bg-[linear-gradient(180deg,#EEF0FC_0%,#FFFFFF_100%)] bg-no-repeat"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute right-3 top-3 w-[48%]">
          <svg
            aria-hidden="true"
            viewBox="0 8 260 212"
            width="100%"
            height="auto"
            preserveAspectRatio="xMidYMid meet"
            className="block h-auto max-h-[126px] w-full text-[#A9B4E8]"
            style={{
              opacity: 0.24,
              WebkitMaskImage: 'linear-gradient(to bottom, #000 52%, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, #000 52%, transparent 100%)',
            }}
            fill="currentColor"
          >
            <rect x="16" y="72" width="10" height="148" rx="3" />
            <rect x="12" y="104" width="18" height="5" rx="2" />
            <rect x="234" y="72" width="10" height="148" rx="3" />
            <rect x="230" y="104" width="18" height="5" rx="2" />
            <path d="M21 30l6 42H15z" />
            <path d="M239 30l6 42h-12z" />
            <circle cx="21" cy="27" r="3.5" />
            <circle cx="239" cy="27" r="3.5" />
            <path d="M30 150c0-22 12-36 28-36s28 14 28 36z" />
            <path d="M174 150c0-22 12-36 28-36s28 14 28 36z" />
            <rect x="62" y="148" width="136" height="68" rx="8" />
            <path d="M56 152C56 96 84 64 130 64s74 32 74 88z" />
            <path d="M120 216v-28a10 10 0 0 1 20 0v28z" opacity="0.55" />
            <path d="M130 56v8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path
              d="M130 24a14 14 0 1 0 0 28a14 14 0 1 0 0-28zM137 30a11 11 0 1 1 0 24a11 11 0 1 1 0-24z"
              fillRule="evenodd"
            />
          </svg>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 390 340"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="plans-flight-path" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#D9DDF3" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#EEF0FC" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M332 58C252 92 150 150 34 292"
            fill="none"
            stroke="url(#plans-flight-path)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        <Plane
          aria-hidden="true"
          size={24}
          strokeWidth={1.5}
          className="absolute left-[85%] top-[17%] -translate-x-1/2 -translate-y-1/2 -rotate-[30deg] text-[#8E9BE0]"
          style={{ opacity: 0.7 }}
        />
      </div>

      <header className="relative z-10 flex shrink-0 items-center justify-between gap-3">
        <h1 className="app-title text-[2rem]">My Plans</h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => setNotificationsOpen(true)}
            className="app-press relative grid h-11 w-11 place-items-center rounded-full border border-white/80 bg-white/70 text-[#1E2A4A] shadow-[0_6px_16px_-10px_rgba(30,42,74,0.45)] backdrop-blur-sm"
          >
            <Bell size={20} strokeWidth={1.9} />
            <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-red-500 text-[10px] font-semibold leading-none text-white">
              1
            </span>
          </button>
        </div>
      </header>

      <div
        role="tablist"
        aria-label="Plan tabs"
        aria-orientation="horizontal"
        className="glass relative z-10 mt-4 grid grid-cols-4 rounded-[22px] p-1"
      >
        <span
          aria-hidden="true"
          className="teal-glass pointer-events-none absolute bottom-1 left-1 top-1 z-[1] w-[calc((100%_-_0.5rem)/4)] rounded-[18px] border border-white/80 bg-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_16px_-8px_rgba(14,124,134,0.5)] transition-transform duration-200 ease-out"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />

        {TABS.map(({ id, label, icon }) => {
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-label={label}
              aria-selected={active}
              onClick={() => setTab(id)}
              className={`app-press relative z-10 flex min-h-[44px] min-w-0 flex-col items-center justify-center gap-1 rounded-[18px] px-1 py-1.5 ${
                active
                  ? 'text-[#0E7C86] outline outline-[1.5px] -outline-offset-1 outline-teal-600/45'
                  : 'text-[#7c8a8b]'
              }`}
            >
              <Icon name={icon} size={17} strokeWidth={active ? 2.1 : 1.75} />
              <span className="min-w-0 text-center text-[11px] font-medium leading-[1.15]">
                {label}
              </span>
            </button>
          )
        })}

        <span aria-hidden="true" className="pointer-events-none absolute inset-1 z-[2]">
          {Array.from({ length: SEPARATOR_COUNT }).map((_, index) => {
            const hidden = index === activeIndex || index === activeIndex - 1
            return (
              <span
                key={index}
                className="absolute top-1/2 h-[55%] w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-[#9AA3B5] transition-opacity duration-200"
                style={{
                  left: `${((index + 1) * 100) / TABS.length}%`,
                  opacity: hidden ? 0 : 1,
                }}
              />
            )
          })}
        </span>
      </div>

      <div key={tab} className="page-enter relative z-10 mt-4 min-w-0 flex-1">
        {tab === 'yapilacaklar' && <TodosTab />}
        {tab === 'rezervasyonlar' && <ReservationsTab />}
        {tab === 'istek' && <WishlistTab />}
        {tab === 'deneyimler' && <ExperiencesTab />}
      </div>

      {notificationsOpen && <NotificationsScreen onClose={() => setNotificationsOpen(false)} />}
    </section>
  )
}
