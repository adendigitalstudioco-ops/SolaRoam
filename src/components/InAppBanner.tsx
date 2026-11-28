import { useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, Info } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

const styles = {
  success: 'bg-teal-600 text-white',
  error: 'bg-rose-600 text-white',
  info: 'bg-slate-800 text-white',
}

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
}

export default function InAppBanner() {
  const banner = useAppStore((s) => s.banner)
  const isOffline = useAppStore((s) => s.isOffline)
  const hideBanner = useAppStore((s) => s.hideBanner)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!banner) return
    setLeaving(false)
    const leaveTimer = window.setTimeout(() => setLeaving(true), 2700)
    const hideTimer = window.setTimeout(hideBanner, 3000)
    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(hideTimer)
    }
  }, [banner, hideBanner])

  if (!banner) return null

  const Icon = icons[banner.type]

  return (
    <div
      className={`pointer-events-none absolute inset-x-3 z-50 ${isOffline ? 'top-10' : 'top-3'}`}
    >
      <div
        key={`${banner.type}-${banner.message}`}
        className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium shadow-lg ${
          styles[banner.type]
        } ${leaving ? 'banner-out' : 'banner-in'}`}
      >
        <Icon size={18} className="shrink-0" />
        <span className="flex-1">{banner.message}</span>
      </div>
    </div>
  )
}
