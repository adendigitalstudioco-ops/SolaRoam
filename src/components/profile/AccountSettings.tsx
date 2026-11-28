import { useState } from 'react'
import {
  AtSign,
  KeyRound,
  Languages,
  Mail,
  Phone,
  Snowflake,
  Trash2,
  UserRound,
} from 'lucide-react'
import Portal from '../Portal'
import SheetShell from '../plans/SheetShell'
import SettingsRow from './SettingsRow'
import SettingsSection from './SettingsSection'
import SettingsSubPage from './SettingsSubPage'

type AccountSettingsProps = {
  onBack: () => void
}

type LanguageCode = 'tr' | 'en'

function Badge({ tone, children }: { tone: 'green' | 'orange'; children: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${
        tone === 'green'
          ? 'border-emerald-500/25 bg-emerald-500/12 text-emerald-700'
          : 'border-amber-500/30 bg-amber-500/14 text-amber-700'
      }`}
    >
      {children}
    </span>
  )
}

export default function AccountSettings({ onBack }: AccountSettingsProps) {
  const [name, setName] = useState('Elif Yilmaz')
  const [username, setUsername] = useState('elifgezgin')
  const [language, setLanguage] = useState<LanguageCode>('en')
  const [editing, setEditing] = useState(false)
  const [draftName, setDraftName] = useState(name)
  const [draftUsername, setDraftUsername] = useState(username)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [passwords, setPasswords] = useState({ old: '', next: '', repeat: '' })
  const [deleteOpen, setDeleteOpen] = useState(false)

  const openEditor = () => {
    setDraftName(name)
    setDraftUsername(username)
    setEditing(true)
  }

  const saveEditor = () => {
    setName(draftName.trim() || name)
    setUsername(draftUsername.trim().replace(/^@/, '') || username)
    setEditing(false)
  }

  const closePassword = () => {
    setPasswordOpen(false)
    setPasswords({ old: '', next: '', repeat: '' })
  }

  const inputClass =
    'h-11 w-full rounded-2xl border border-white/70 bg-white/55 px-3.5 text-[13px] font-medium text-[#1E2A4A] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] outline-none placeholder:text-[#A3ACAC] focus:border-teal-600/60'

  return (
    <SettingsSubPage title="Account" onBack={onBack}>
      <div className="flex flex-col items-center pb-5 pt-1">
        <img
          src="/images/avatar-elif.svg"
          alt={`${name} profile photo`}
          className="h-24 w-24 rounded-full border-2 border-white/80 object-cover shadow-[0_10px_26px_-14px_rgba(22,44,48,0.55)]"
        />
        <button type="button" className="app-press mt-2 text-[12px] font-semibold text-teal-700">
          Change Photo
        </button>
      </div>

      <SettingsSection>
        <SettingsRow icon={UserRound} title="Full Name" value={name} onClick={openEditor} />
        <SettingsRow icon={AtSign} title="Username" value={`@${username}`} onClick={openEditor} />
        <SettingsRow
          icon={Mail}
          title="Email"
          description="elif@gezgin.app"
          right={<Badge tone="green">Verified</Badge>}
        />
        <SettingsRow
          icon={Phone}
          title="Phone"
          description="+90 532 000 00 00"
          right={<Badge tone="orange">Unverified</Badge>}
        />
        <SettingsRow
          icon={KeyRound}
          title="Change Password"
          onClick={() => setPasswordOpen(true)}
        />
        <SettingsRow
          icon={Languages}
          title="Language"
          right={
            <div className="flex items-center gap-1 rounded-full border border-white/70 bg-white/40 p-0.5">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  language === 'en' ? 'bg-teal-600 text-white shadow-sm' : 'text-[#6B7789]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('tr')}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  language === 'tr' ? 'bg-teal-600 text-white shadow-sm' : 'text-[#6B7789]'
                }`}
              >
                Türkçe
              </button>
            </div>
          }
        />
      </SettingsSection>

      {editing ? (
        <div className="glass glass--card mt-3 p-4">
          <label className="block text-[11px] font-semibold text-[#6B7789]">
            Full Name
            <input
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
              className={`mt-1.5 ${inputClass}`}
            />
          </label>
          <label className="mt-3 block text-[11px] font-semibold text-[#6B7789]">
            Username
            <input
              value={draftUsername}
              onChange={(event) => setDraftUsername(event.target.value)}
              className={`mt-1.5 ${inputClass}`}
            />
          </label>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="flex-1 rounded-2xl border border-white/70 bg-white/55 py-2.5 text-[13px] font-semibold text-[#1E2A4A]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveEditor}
              className="flex-1 rounded-2xl bg-teal-600 py-2.5 text-[13px] font-semibold text-white shadow-sm"
            >
              Save
            </button>
          </div>
        </div>
      ) : null}

      <SettingsSection title="Account Actions" className="mt-5">
        <SettingsRow
          icon={Snowflake}
          title="Freeze Account"
          description="Your account will be temporarily deactivated"
          onClick={() => undefined}
        />
        <SettingsRow
          icon={Trash2}
          title="Delete Account"
          description="All your data will be permanently deleted"
          tone="danger"
          onClick={() => setDeleteOpen(true)}
        />
      </SettingsSection>

      {passwordOpen ? (
        <SheetShell
          title="Change Password"
          description="Confirm your current password and set a new one."
          onClose={closePassword}
        >
          <div className="space-y-3 pb-2">
            <label className="block text-[11px] font-semibold text-[#6B7789]">
              Current password
              <input
                type="password"
                value={passwords.old}
                onChange={(event) => setPasswords({ ...passwords, old: event.target.value })}
                className={`mt-1.5 ${inputClass}`}
              />
            </label>
            <label className="block text-[11px] font-semibold text-[#6B7789]">
              New password
              <input
                type="password"
                value={passwords.next}
                onChange={(event) => setPasswords({ ...passwords, next: event.target.value })}
                className={`mt-1.5 ${inputClass}`}
              />
            </label>
            <label className="block text-[11px] font-semibold text-[#6B7789]">
              New password (repeat)
              <input
                type="password"
                value={passwords.repeat}
                onChange={(event) => setPasswords({ ...passwords, repeat: event.target.value })}
                className={`mt-1.5 ${inputClass}`}
              />
            </label>
          </div>
          <div className="mt-4 flex gap-2 pb-1">
            <button
              type="button"
              onClick={closePassword}
              className="flex-1 rounded-2xl border border-white/70 bg-white/55 py-3 text-[13px] font-semibold text-[#1E2A4A]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={closePassword}
              className="flex-1 rounded-2xl bg-teal-600 py-3 text-[13px] font-semibold text-white shadow-sm"
            >
              Save
            </button>
          </div>
        </SheetShell>
      ) : null}

      {deleteOpen ? (
        <Portal>
          <div className="absolute inset-0 z-[130] flex items-center justify-center px-6">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setDeleteOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <div
              role="alertdialog"
              aria-modal="true"
              aria-label="Delete Account"
              className="glass glass--card relative w-full max-w-[300px] p-5"
            >
              <div className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-rose-200/70 bg-rose-500/10 text-rose-500">
                <Trash2 size={20} strokeWidth={1.9} />
              </div>
              <h2 className="mt-3 text-center text-[17px] font-bold text-[#1E2A4A]">
                Delete Account
              </h2>
              <p className="mt-1 text-center text-[12px] font-medium leading-relaxed text-[#6B7789]">
                This cannot be undone. Your account and all memory cards will be permanently deleted.
              </p>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setDeleteOpen(false)}
                  className="flex-1 rounded-2xl border border-white/70 bg-white/55 py-2.5 text-[13px] font-semibold text-[#1E2A4A]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteOpen(false)}
                  className="flex-1 rounded-2xl bg-rose-600 py-2.5 text-[13px] font-semibold text-white shadow-sm"
                >
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </Portal>
      ) : null}
    </SettingsSubPage>
  )
}
