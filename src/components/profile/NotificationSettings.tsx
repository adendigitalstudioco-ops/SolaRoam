import { useState } from 'react'
import {
  Bell,
  CreditCard,
  EyeOff,
  Megaphone,
  Moon,
  Percent,
  ShieldAlert,
  Volume2,
} from 'lucide-react'
import SheetShell from '../plans/SheetShell'
import SettingsRow from './SettingsRow'
import SettingsSection from './SettingsSection'
import SettingsSubPage from './SettingsSubPage'
import SettingsToggle from './SettingsToggle'
import { useAppStore } from '../../store/useAppStore'

const SOUNDS = ['Default', 'Crystal', 'Pop', 'Silent']

const inputClass =
  'h-11 w-full rounded-xl border border-white/70 bg-white/55 px-3 text-[13px] font-semibold tabular-nums text-[#1E2A4A] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] outline-none focus:border-teal-600/60 disabled:opacity-50'

type NotificationSettingsProps = {
  onBack: () => void
}

export default function NotificationSettings({ onBack }: NotificationSettingsProps) {
  const master = useAppStore((s) => s.notifications)
  const setMaster = useAppStore((s) => s.setNotifications)
  const [payment, setPayment] = useState(true)
  const [cashback, setCashback] = useState(true)
  const [campaign, setCampaign] = useState(false)
  const [sound, setSound] = useState('Default')
  const [soundOpen, setSoundOpen] = useState(false)
  const [quiet, setQuiet] = useState(false)
  const [quietStart, setQuietStart] = useState('23:00')
  const [quietEnd, setQuietEnd] = useState('08:00')
  const [hideContent, setHideContent] = useState(false)

  return (
    <SettingsSubPage title="Notifications" onBack={onBack}>
      <SettingsSection>
        <SettingsToggle
          icon={Bell}
          title="All Notifications"
          description="Manage your notification preferences"
          value={master}
          onChange={(value) => {
            setMaster(value)
            if (!value) setSoundOpen(false)
          }}
        />
      </SettingsSection>

      <SettingsSection className="mt-3">
        <SettingsToggle
          icon={CreditCard}
          title="Payment Notifications"
          description="Sent and received"
          value={payment}
          onChange={setPayment}
          disabled={!master}
        />
        <SettingsToggle
          icon={Percent}
          title="Cashback Notifications"
          value={cashback}
          onChange={setCashback}
          disabled={!master}
        />
        <SettingsToggle
          icon={Megaphone}
          title="Campaigns & Announcements"
          value={campaign}
          onChange={setCampaign}
          disabled={!master}
        />
      </SettingsSection>

      <SettingsSection title="Security" className="mt-5">
        <SettingsToggle
          icon={ShieldAlert}
          title="Security Alerts"
          description="Always on"
          value
          onChange={() => undefined}
          disabled
        />
      </SettingsSection>

      <SettingsSection title="Sound & Appearance" className="mt-5">
        <SettingsRow
          icon={Volume2}
          title="Notification Sound"
          value={sound}
          showChevron={master}
          onClick={master ? () => setSoundOpen(true) : undefined}
          className={master ? '' : 'pointer-events-none opacity-50'}
        />
        <div>
          <SettingsToggle
            icon={Moon}
            title="Quiet Hours"
            description={`${quietStart} – ${quietEnd}`}
            value={quiet}
            onChange={setQuiet}
            disabled={!master}
          />
          {quiet ? (
            <div className="grid grid-cols-2 gap-2 px-4 pb-3">
              <label className="block text-[11px] font-semibold text-[#6B7789]">
                Start
                <input
                  type="time"
                  aria-label="Quiet hours start"
                  value={quietStart}
                  onChange={(event) => setQuietStart(event.target.value)}
                  disabled={!master}
                  className={`mt-1.5 ${inputClass}`}
                />
              </label>
              <label className="block text-[11px] font-semibold text-[#6B7789]">
                End
                <input
                  type="time"
                  aria-label="Quiet hours end"
                  value={quietEnd}
                  onChange={(event) => setQuietEnd(event.target.value)}
                  disabled={!master}
                  className={`mt-1.5 ${inputClass}`}
                />
              </label>
            </div>
          ) : null}
        </div>
        <SettingsToggle
          icon={EyeOff}
          title="Hide Content on Lock Screen"
          description="Amounts stay hidden"
          value={hideContent}
          onChange={setHideContent}
          disabled={!master}
        />
      </SettingsSection>

      {soundOpen ? (
        <SheetShell
          title="Notification Sound"
          description="Choose the sound that plays for notifications."
          onClose={() => setSoundOpen(false)}
        >
          <div className="space-y-2 pb-2">
            {SOUNDS.map((item) => {
              const selected = sound === item
              return (
                <button
                  key={item}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setSound(item)
                    setSoundOpen(false)
                  }}
                  className={`app-press flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left ${
                    selected
                      ? 'border-teal-600/40 bg-teal-50/70'
                      : 'border-white/70 bg-white/45'
                  }`}
                >
                  <span className="text-[14px] font-semibold text-[#1E2A4A]">{item}</span>
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${
                      selected ? 'border-teal-600' : 'border-[#C9D1D9]'
                    }`}
                  >
                    {selected ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-teal-600" />
                    ) : null}
                  </span>
                </button>
              )
            })}
          </div>
        </SheetShell>
      ) : null}
    </SettingsSubPage>
  )
}
