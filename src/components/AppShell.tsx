import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import BottomNav from './BottomNav'
import Explore from '../pages/Explore'
import Language from '../pages/Language'
import Plans from '../pages/Plans'
import User from '../pages/User'
import Wallet from '../pages/Wallet'

const PANELS: { path: string; node: ReactNode; bare?: boolean; enter?: boolean }[] = [
  { path: '/', node: <Explore />, bare: true },
  { path: '/planlar', node: <Plans /> },
  { path: '/dil', node: <Language />, bare: true },
  { path: '/cuzdan', node: <Wallet /> },
  { path: '/kullanici', node: <User /> },
]

function Panel({
  active,
  bare,
  enter = true,
  children,
}: {
  active: boolean
  bare?: boolean
  enter?: boolean
  children: ReactNode
}) {
  return (
    <div
      aria-hidden={!active}
      tabIndex={0}
      style={{
        visibility: active ? 'visible' : 'hidden',
        opacity: active ? 1 : 0,
        pointerEvents: active ? 'auto' : 'none',
      }}
      className={
        (bare
          ? 'absolute inset-0 w-full max-w-full overflow-hidden'
          : 'app-tab-scroll absolute inset-0 w-full max-w-full') +
        (active && enter ? ' page-fade' : '')
      }
    >
      {children}
    </div>
  )
}

export default function AppShell() {
  const { pathname } = useLocation()

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      window.dispatchEvent(new Event('app:tabchange'))
    })
    return () => window.cancelAnimationFrame(frame)
  }, [pathname])

  return (
    <>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {PANELS.map((panel) => {
          const active = pathname === panel.path
          return (
            <Panel
              key={`${panel.path}:${active ? pathname : 'idle'}`}
              active={active}
              bare={panel.bare}
              enter={panel.enter}
            >
              {panel.node}
            </Panel>
          )
        })}
      </div>
      <BottomNav />
    </>
  )
}
