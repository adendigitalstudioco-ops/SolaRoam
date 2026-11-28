import { useRef, useState } from 'react'
import {
  Bell,
  Palette,
  Percent,
  Power,
  ShieldCheck,
  UserRound,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import SettingsRow from '../components/profile/SettingsRow'
import SettingsSection from '../components/profile/SettingsSection'
import SettingsSubPage from '../components/profile/SettingsSubPage'
import AccountSettings from '../components/profile/AccountSettings'
import CashbackSettings from '../components/profile/CashbackSettings'
import NotificationSettings from '../components/profile/NotificationSettings'
import SecuritySettings from '../components/profile/SecuritySettings'
import WalletSettings from '../components/profile/WalletSettings'
import { useAppStore } from '../store/useAppStore'

type MenuId = 'hesap' | 'bildirim' | 'cuzdan' | 'cashback' | 'guvenlik' | 'kisisellestirme'

type MenuItem = {
  id: MenuId
  label: string
  icon: LucideIcon
}

const MENU: MenuItem[] = [
  { id: 'hesap', label: 'Account', icon: UserRound },
  { id: 'bildirim', label: 'Notifications', icon: Bell },
  { id: 'cuzdan', label: 'Wallet', icon: Wallet },
  { id: 'cashback', label: 'Cashback', icon: Percent },
  { id: 'guvenlik', label: 'Security', icon: ShieldCheck },
  { id: 'kisisellestirme', label: 'Personalization', icon: Palette },
]

export default function User() {
  const [activeId, setActiveId] = useState<MenuId | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const userName = useAppStore((s) => s.user.name)

  const scrollToTop = () => {
    const scrollEl = sectionRef.current?.parentElement
    if (scrollEl) scrollEl.scrollTop = 0
  }

  const openMenu = (id: MenuId) => {
    scrollToTop()
    setActiveId(id)
  }

  const closeMenu = () => {
    scrollToTop()
    setActiveId(null)
  }

  const activeItem = activeId ? MENU.find((item) => item.id === activeId) ?? null : null

  return (
    <section ref={sectionRef} className="relative flex h-full min-h-0 w-full min-w-0 max-w-full flex-col overflow-x-clip">
      {activeItem ? (
        activeItem.id === 'hesap' ? (
          <AccountSettings onBack={closeMenu} />
        ) : activeItem.id === 'bildirim' ? (
          <NotificationSettings onBack={closeMenu} />
        ) : activeItem.id === 'cuzdan' ? (
          <WalletSettings onBack={closeMenu} />
        ) : activeItem.id === 'cashback' ? (
          <CashbackSettings onBack={closeMenu} />
        ) : activeItem.id === 'guvenlik' ? (
          <SecuritySettings onBack={closeMenu} />
        ) : (
          <SettingsSubPage title={activeItem.label} onBack={closeMenu}>
            {null}
          </SettingsSubPage>
        )
      ) : (
        <>
          <header className="relative z-10 flex shrink-0 items-center">
            <h1 className="app-title profile-rise text-[2rem]">Profile</h1>
          </header>

          <div className="glass glass--card profile-rise relative z-10 mt-4 flex items-center gap-3.5 p-4">
            <img
              src="/images/avatar-elif.svg"
              alt={`${userName} profile photo`}
              className="h-14 w-14 shrink-0 rounded-full border border-white/80 object-cover shadow-[0_6px_16px_-10px_rgba(22,44,48,0.55)]"
            />
            <div className="min-w-0">
              <p className="truncate text-[17px] font-bold tracking-[-0.02em] text-[#1E2A4A]">
                {userName}
              </p>
              <p className="mt-0.5 truncate text-[11px] font-medium text-[#8A96A8]">
                Phantom: 7xKp...3fQa
              </p>
            </div>
          </div>

          <SettingsSection className="relative z-10 mt-4">
            {MENU.map((item) => (
              <SettingsRow
                key={item.id}
                icon={item.icon}
                title={item.label}
                className="py-2.5"
                onClick={() => openMenu(item.id)}
              />
            ))}
          </SettingsSection>

          <button
            type="button"
            className="glass glass--card app-press relative z-10 mt-auto flex w-full items-center gap-3 px-4 py-3 text-left border-rose-200/70! bg-rose-500/10! text-rose-600"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-rose-200/70 bg-white/60 text-rose-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
              <Power size={18} strokeWidth={1.9} />
            </span>
            <span className="min-w-0 flex-1 text-[14px] font-semibold tracking-[-0.01em]">
              Disconnect Wallet
            </span>
          </button>
        </>
      )}
    </section>
  )
}
