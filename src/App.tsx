import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppShell from './components/AppShell'
import AppSurface from './components/AppSurface'
import InAppBanner from './components/InAppBanner'
import PhoneFrame from './components/PhoneFrame'
import CitySelect from './pages/CitySelect'
import Onboarding from './pages/Onboarding'
import { useAppStore } from './store/useAppStore'

const TAB_PATHS = new Set(['/', '/planlar', '/dil', '/cuzdan', '/kullanici'])

export default function App() {
  const onboarded = useAppStore((s) => s.onboarded)
  const selectedCity = useAppStore((s) => s.selectedCity)
  const location = useLocation()

  if (!onboarded) {
    return (
      <PhoneFrame>
        <InAppBanner />
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="*" element={<Navigate to="/onboarding" replace />} />
        </Routes>
      </PhoneFrame>
    )
  }

  if (!selectedCity) {
    return (
      <PhoneFrame>
        <AppSurface>
          <CitySelect />
        </AppSurface>
      </PhoneFrame>
    )
  }

  if (!TAB_PATHS.has(location.pathname)) {
    return <Navigate to="/" replace />
  }

  return (
    <PhoneFrame>
      <AppSurface>
        <AppShell />
      </AppSurface>
    </PhoneFrame>
  )
}
