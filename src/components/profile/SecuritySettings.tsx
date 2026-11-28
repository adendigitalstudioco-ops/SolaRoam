import { useEffect, useState } from 'react'
import {
  Delete,
  Fingerprint,
  History,
  KeyRound,
  Laptop,
  LockKeyhole,
  MapPin,
  MonitorOff,
  ShieldCheck,
  Smartphone,
  Tablet,
  Timer,
  type LucideIcon,
} from 'lucide-react'
import { useSecurityStore, type AutoLockDelay } from '../../store/useSecurityStore'
import { clearPin, savePin } from '../../utils/secureStorage'
import { setScreenCaptureBlocked } from '../../utils/screenSecurity'
import SheetShell from '../plans/SheetShell'
import SettingsRow from './SettingsRow'
import SettingsSection from './SettingsSection'
import SettingsSubPage from './SettingsSubPage'
import SettingsToggle from './SettingsToggle'

const AUTO_LOCK_OPTIONS: { id: AutoLockDelay; label: string }[] = [
  { id: 'immediate', label: 'Immediately' },
  { id: '1m', label: '1 min' },
  { id: '5m', label: '5 min' },
  { id: '15m', label: '15 min' },
]

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'delete']

type LoginRecord = {
  id: string
  date: string
  time: string
  device: string
  location: string
  icon: LucideIcon
}

const LOGIN_HISTORY: LoginRecord[] = [
  {
    id: 'login-1',
    date: 'Nov 28, 2026',
    time: '09:42',
    device: 'iPhone 15 Pro',
    location: 'Istanbul, Turkey',
    icon: Smartphone,
  },
  {
    id: 'login-2',
    date: 'Nov 27, 2026',
    time: '21:18',
    device: 'MacBook Pro',
    location: 'Istanbul, Turkey',
    icon: Laptop,
  },
  {
    id: 'login-3',
    date: 'Nov 26, 2026',
    time: '14:06',
    device: 'iPad Air',
    location: 'Bodrum, Turkey',
    icon: Tablet,
  },
  {
    id: 'login-4',
    date: 'Nov 25, 2026',
    time: '08:54',
    device: 'iPhone 15 Pro',
    location: 'Izmir, Turkey',
    icon: Smartphone,
  },
  {
    id: 'login-5',
    date: 'Nov 23, 2026',
    time: '19:31',
    device: 'iPhone 15 Pro',
    location: 'Istanbul, Turkey',
    icon: Smartphone,
  },
]

export default function SecuritySettings({ onBack }: { onBack: () => void }) {
  const {
    appLockEnabled,
    biometricEnabled,
    autoLock,
    transactionApproval,
    twoFactorEnabled,
    twoFactorMethod,
    screenshotBlock,
    setAppLockEnabled,
    setBiometricEnabled,
    setAutoLock,
    setTransactionApproval,
    setTwoFactorEnabled,
    setTwoFactorMethod,
    setScreenshotBlock,
  } = useSecurityStore()

  const [view, setView] = useState<'main' | 'history'>('main')
  const [autoLockOpen, setAutoLockOpen] = useState(false)
  const [pinSheetOpen, setPinSheetOpen] = useState(false)
  const [pinStep, setPinStep] = useState<'create' | 'confirm'>('create')
  const [pin, setPin] = useState('')
  const [pinConfirm, setPinConfirm] = useState('')
  const [pinError, setPinError] = useState('')

  useEffect(() => {
    setScreenCaptureBlocked(screenshotBlock)
  }, [screenshotBlock])

  const autoLockLabel =
    AUTO_LOCK_OPTIONS.find((option) => option.id === autoLock)?.label ?? 'Immediately'

  const openPinSheet = () => {
    setPinStep('create')
    setPin('')
    setPinConfirm('')
    setPinError('')
    setPinSheetOpen(true)
  }

  const closePinSheet = () => {
    setPinSheetOpen(false)
    setPinStep('create')
    setPin('')
    setPinConfirm('')
    setPinError('')
  }

  const handleAppLockChange = (value: boolean) => {
    if (value) {
      openPinSheet()
      return
    }
    setAppLockEnabled(false)
    void clearPin()
  }

  const handleDigit = (digit: string) => {
    if (pinStep === 'create') {
      if (pin.length >= 6) return
      setPin((current) => current + digit)
    } else {
      if (pinConfirm.length >= 6) return
      setPinConfirm((current) => current + digit)
    }
    setPinError('')
  }

  const handleDelete = () => {
    if (pinStep === 'create') {
      setPin((current) => current.slice(0, -1))
    } else {
      setPinConfirm((current) => current.slice(0, -1))
    }
    setPinError('')
  }

  const handlePinContinue = async () => {
    if (pinStep === 'create') {
      if (pin.length < 4) {
        setPinError('PIN must be at least 4 digits.')
        return
      }
      setPinStep('confirm')
      setPinConfirm('')
      setPinError('')
      return
    }

    if (pinConfirm.length < 4) {
      setPinError('PIN must be at least 4 digits.')
      return
    }
    if (pin !== pinConfirm) {
      setPinError('PINs do not match.')
      setPinConfirm('')
      return
    }

    try {
      await savePin(pin)
      setAppLockEnabled(true)
      closePinSheet()
    } catch {
      setPinError('Secure storage unavailable.')
    }
  }

  if (view === 'history') {
    return (
      <SettingsSubPage title="Login History" onBack={() => setView('main')}>
        <SettingsSection title="Recent Sessions">
          {LOGIN_HISTORY.map((record) => {
            const RecordIcon = record.icon
            return (
              <div key={record.id} className="flex items-start gap-3 px-4 py-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/70 bg-white/45 text-teal-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
                  <RecordIcon size={18} strokeWidth={1.9} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold tracking-[-0.01em] text-[#1E2A4A]">
                    {record.device}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-[#8A96A8]">
                    <MapPin size={11} strokeWidth={2} />
                    {record.location}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-[10px] font-semibold tabular-nums text-[#1E2A4A]">
                    {record.date}
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium tabular-nums text-[#8A96A8]">
                    {record.time}
                  </p>
                </div>
              </div>
            )
          })}
        </SettingsSection>
      </SettingsSubPage>
    )
  }

  return (
    <SettingsSubPage title="Security" onBack={onBack}>
      <SettingsSection title="App Lock">
        <SettingsToggle
          icon={LockKeyhole}
          title="App Lock (PIN)"
          description="Require a PIN when opening the app"
          value={appLockEnabled}
          onChange={handleAppLockChange}
        />
        <SettingsToggle
          icon={Fingerprint}
          title="Biometric Login"
          description="Face ID / Fingerprint"
          value={biometricEnabled}
          onChange={setBiometricEnabled}
        />
        <SettingsRow
          icon={Timer}
          title="Auto-Lock"
          value={autoLockLabel}
          onClick={() => setAutoLockOpen(true)}
        />
      </SettingsSection>

      <SettingsSection title="Transaction Security" className="mt-5">
        <SettingsToggle
          icon={ShieldCheck}
          title="Transaction Approval"
          description="Biometrics required for sends and payments"
          value={transactionApproval}
          onChange={setTransactionApproval}
        />
        <SettingsToggle
          icon={KeyRound}
          title="Two-Factor Authentication"
          description="Require extra verification on login"
          value={twoFactorEnabled}
          onChange={setTwoFactorEnabled}
        />
        {twoFactorEnabled ? (
          <SettingsRow
            icon={ShieldCheck}
            title="Verification Method"
            right={
              <div className="flex items-center gap-0.5 rounded-full border border-white/70 bg-white/40 p-0.5">
                <button
                  type="button"
                  onClick={() => setTwoFactorMethod('app')}
                  aria-pressed={twoFactorMethod === 'app'}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    twoFactorMethod === 'app'
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'text-[#6B7789]'
                  }`}
                >
                  Authenticator App
                </button>
                <button
                  type="button"
                  onClick={() => setTwoFactorMethod('sms')}
                  aria-pressed={twoFactorMethod === 'sms'}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    twoFactorMethod === 'sms'
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'text-[#6B7789]'
                  }`}
                >
                  SMS
                </button>
              </div>
            }
          />
        ) : null}
      </SettingsSection>

      <SettingsSection title="Privacy" className="mt-5">
        <SettingsToggle
          icon={MonitorOff}
          title="Block Screenshots"
          description="Block screenshots and recording on the seed phrase screen"
          value={screenshotBlock}
          onChange={setScreenshotBlock}
        />
      </SettingsSection>

      <SettingsSection title="Account Activity" className="mt-5">
        <SettingsRow
          icon={History}
          title="Login History"
          description="Last 5 sessions"
          onClick={() => setView('history')}
        />
      </SettingsSection>

      {autoLockOpen ? (
        <SheetShell
          title="Auto-Lock"
          description="After how long should the app lock?"
          onClose={() => setAutoLockOpen(false)}
        >
          <div className="space-y-2">
            {AUTO_LOCK_OPTIONS.map((option) => {
              const selected = autoLock === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setAutoLock(option.id)
                    setAutoLockOpen(false)
                  }}
                  className={`app-press flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left ${
                    selected
                      ? 'border-teal-600/40 bg-teal-50/70'
                      : 'border-white/70 bg-white/45'
                  }`}
                >
                  <span className="text-[14px] font-semibold text-[#1E2A4A]">
                    {option.label}
                  </span>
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

      {pinSheetOpen ? (
        <SheetShell
          title={pinStep === 'create' ? 'Set PIN' : 'Confirm PIN'}
          description={
            pinStep === 'create'
              ? 'Create a 4-6 digit PIN.'
              : 'Re-enter your PIN.'
          }
          onClose={closePinSheet}
        >
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2.5">
              {Array.from({ length: 6 }).map((_, index) => {
                const filled =
                  index < (pinStep === 'create' ? pin.length : pinConfirm.length)
                return (
                  <span
                    key={index}
                    className={`h-3 w-3 rounded-full border ${
                      filled
                        ? 'border-teal-600 bg-teal-600'
                        : 'border-[#C9D1D9] bg-white/40'
                    }`}
                  />
                )
              })}
            </div>
            <p className="mt-2 text-[11px] font-medium text-[#8A96A8]">
              4-6 digit PIN
            </p>
            {pinError ? (
              <p className="mt-2 text-[11px] font-semibold text-rose-600">{pinError}</p>
            ) : null}

            <div className="mt-4 grid w-full grid-cols-3 gap-2">
              {KEYPAD_KEYS.map((key, index) => {
                if (key === '') {
                  return <span key={`empty-${index}`} />
                }
                if (key === 'delete') {
                  return (
                    <button
                      key="delete"
                      type="button"
                      aria-label="Delete last digit"
                      onClick={handleDelete}
                      className="glass glass--pill app-press grid h-14 place-items-center text-[#1E2A4A]"
                    >
                      <Delete size={20} strokeWidth={1.9} />
                    </button>
                  )
                }
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleDigit(key)}
                    className="glass glass--pill app-press h-14 text-[20px] font-semibold text-[#1E2A4A]"
                  >
                    {key}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handlePinContinue}
              disabled={
                pinStep === 'create' ? pin.length < 4 : pinConfirm.length < 4
              }
              className="mt-4 w-full rounded-2xl bg-teal-600 py-3 text-[14px] font-semibold text-white shadow-sm disabled:opacity-40"
            >
              {pinStep === 'create' ? 'Continue' : 'Confirm'}
            </button>
          </div>
        </SheetShell>
      ) : null}
    </SettingsSubPage>
  )
}
