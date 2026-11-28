import { useState, type CSSProperties } from 'react'
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  CloudSun,
  MapPin,
  Users,
  type LucideIcon,
} from 'lucide-react'
import Portal from '../components/Portal'

type Category = 'Reminders' | 'Updates' | 'Social'

type Notification = {
  id: number
  icon: LucideIcon
  iconClass: string
  category: Category
  title: string
  description: string
  detail: string
  time: string
  unread: boolean
}

const CATEGORIES = ['All', 'Reminders', 'Updates', 'Social'] as const

const NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    icon: Bell,
    iconClass: 'bg-pink-100 text-pink-500',
    category: 'Reminders',
    title: 'Upcoming Plan!',
    description: 'Your dinner plan in Galata starts today at 7:30 PM.',
    detail:
      'Your dinner plan in Galata starts today at 7:30 PM. Your reservation is confirmed and your table by the window is ready. Remember to check traffic before you leave.',
    time: '5 min ago',
    unread: true,
  },
  {
    id: 2,
    icon: Check,
    iconClass: 'bg-teal-100 text-teal-600',
    category: 'Updates',
    title: 'Plan Completed 🎉',
    description: 'You successfully completed your Basilica Cistern tour!',
    detail:
      'You successfully completed your Basilica Cistern tour! Your memory card was added to your passport and you earned 45 TL cashback. Check out recommendations for your next stop.',
    time: '1 hour ago',
    unread: false,
  },
  {
    id: 3,
    icon: Users,
    iconClass: 'bg-purple-100 text-purple-500',
    category: 'Social',
    title: 'Your Friend Added a Plan',
    description: 'Deniz created a "Coffee by the Beach" plan for you.',
    detail:
      'Deniz created a "Coffee by the Beach" plan for you. You are meeting in Ortakoy on Saturday at 4:00 PM. Just approve the plan to join.',
    time: '2 hours ago',
    unread: false,
  },
  {
    id: 4,
    icon: CloudSun,
    iconClass: 'bg-amber-100 text-amber-500',
    category: 'Updates',
    title: 'Weather Alert',
    description: 'It will be 28°C in Istanbul tomorrow. Plan accordingly!',
    detail:
      'It will be 28°C in Istanbul tomorrow. Plan accordingly! Remember to bring sunscreen and water for outdoor activities.',
    time: '3 hours ago',
    unread: true,
  },
  {
    id: 5,
    icon: MapPin,
    iconClass: 'bg-emerald-100 text-emerald-600',
    category: 'Updates',
    title: 'New Recommendation',
    description: 'We found 3 new events near you. Want to explore them?',
    detail:
      'We found 3 new events near you. Want to explore them? This weekend there are open-air concerts and a street food festival in Besiktas.',
    time: '1 day ago',
    unread: false,
  },
  {
    id: 6,
    icon: CalendarDays,
    iconClass: 'bg-purple-100 text-purple-500',
    category: 'Reminders',
    title: 'Reminder',
    description: '1 day left until your Topkapi Palace tour.',
    detail:
      '1 day left until your Topkapi Palace tour. Your ticket is ready; just be there 15 minutes before the entry time.',
    time: '1 day ago',
    unread: false,
  },
]

const clampStyle: CSSProperties = {
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 2,
}

export default function NotificationsScreen({ onClose }: { onClose: () => void }) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [notifications, setNotifications] = useState(NOTIFICATIONS)
  const [openId, setOpenId] = useState<number | null>(null)

  const visible =
    category === 'All'
      ? notifications
      : notifications.filter((item) => item.category === category)

  const handleCard = (id: number) => {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, unread: false } : item)),
    )
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <Portal>
      <div className="absolute inset-0 z-[80] flex flex-col overflow-hidden bg-[linear-gradient(135deg,#EAF2F8_0%,#FBEFF4_50%,#FFFFFF_100%)] pt-[var(--safe-top)]">
        <style>{`.notif-scroll::-webkit-scrollbar{display:none}`}</style>

        <header className="flex shrink-0 items-center gap-3 px-5 pt-4">
          <button
            type="button"
            aria-label="Back"
            onClick={onClose}
            className="app-press grid h-10 w-10 shrink-0 place-items-center text-[#1E2A4A]"
          >
            <ArrowLeft size={20} strokeWidth={2} />
          </button>
          <h1 className="flex-1 text-[24px] font-bold leading-tight text-[#1E2A4A]">
            Notifications
          </h1>
        </header>

        <div
          className="mx-5 mt-5 flex shrink-0 items-center gap-1 overflow-hidden rounded-full p-1"
          style={{
            backgroundColor: 'rgba(255,255,255,0.35)',
            backdropFilter: 'blur(20px) saturate(1.5)',
            WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
            border: '1px solid rgba(255,255,255,0.6)',
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.8), 0 8px 24px -18px rgba(30,42,74,0.45)',
          }}
        >
          {CATEGORIES.map((chip) => {
            const active = chip === category
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setCategory(chip)}
                className={`app-press min-w-0 flex-1 whitespace-nowrap rounded-full px-1 py-2.5 text-[12px] font-medium leading-none tracking-tight transition-colors ${
                  active
                    ? 'bg-white/70 text-[#0F7C80] shadow-[0_4px_10px_-8px_rgba(30,42,74,0.6)]'
                    : 'bg-white/25 text-[#43506A] backdrop-blur-[6px]'
                }`}
              >
                {chip}
              </button>
            )
          })}
        </div>

        <div
          tabIndex={0}
          className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 pb-8 pt-4 outline-none"
        >
          <div className="space-y-3">
            {visible.map((item) => {
              const open = openId === item.id
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={open}
                  onClick={() => handleCard(item.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      handleCard(item.id)
                    }
                  }}
                  className="app-press relative cursor-pointer overflow-hidden rounded-2xl border border-white shadow-[0_10px_26px_-20px_rgba(30,42,74,0.55)] backdrop-blur-md transition-colors duration-[250ms]"
                  style={{
                    backgroundImage: item.unread
                      ? 'linear-gradient(100deg,#FFFFFF 0%,#FDEEF4 100%)'
                      : undefined,
                    backgroundColor: item.unread ? undefined : 'rgba(255,255,255,0.8)',
                  }}
                >
                  {item.unread && (
                    <span className="absolute left-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500 shadow-[0_0_0_2px_rgba(255,255,255,0.9)]" />
                  )}

                  <div className="relative flex items-center gap-3 p-4 pr-[72px]">
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${item.iconClass}`}
                    >
                      <Icon size={21} strokeWidth={2} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-semibold leading-snug text-[#1E2A4A]">
                        {item.title}
                      </p>
                      <p
                        className="mt-1 overflow-hidden text-[13px] leading-snug text-slate-500"
                        style={clampStyle}
                      >
                        {item.description}
                      </p>
                    </div>
                    <span className="absolute right-4 top-4 text-[11px] font-medium text-slate-400">
                      {item.time}
                    </span>
                    <ChevronRight
                      size={18}
                      className="absolute right-3.5 top-1/2 text-slate-400 transition-transform duration-[250ms]"
                      style={{ transform: `translateY(-50%) rotate(${open ? 90 : 0}deg)` }}
                    />
                  </div>

                  <div
                    className="overflow-hidden"
                    style={{
                      display: 'grid',
                      gridTemplateRows: open ? '1fr' : '0fr',
                      transition: 'grid-template-rows 250ms ease',
                    }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="px-4 pb-4 pl-[60px]">
                        <p className="text-[13px] leading-relaxed text-slate-600">{item.detail}</p>
                        <button
                          type="button"
                          onClick={(event) => event.stopPropagation()}
                          className="app-press mt-3 rounded-full bg-teal-600 px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-[0_8px_18px_-12px_rgba(13,148,136,0.9)]"
                        >
                          View details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Portal>
  )
}
