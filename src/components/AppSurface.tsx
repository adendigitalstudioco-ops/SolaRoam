import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import AppBackdrop from './AppBackdrop'
import InAppBanner from './InAppBanner'
import StampCelebration from './StampCelebration'
import ProfileBackdrop from './profile/ProfileBackdrop'

export default function AppSurface({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const isProfile = pathname === '/kullanici'

  return (
    <div
      id="app-surface"
      className="app-shell relative flex min-h-0 flex-1 flex-col overflow-hidden"
    >
      <AppBackdrop />
      {isProfile && <ProfileBackdrop />}
      <InAppBanner />
      <StampCelebration />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  )
}
