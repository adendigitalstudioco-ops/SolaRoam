import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon, { type IconName } from './Icon'
import { useAppStore } from '../store/useAppStore'

type Tab = {
  to: string
  label: string
  icon: IconName
}

const TABS: Tab[] = [
  { to: '/', label: 'Explore', icon: 'compass' },
  { to: '/planlar', label: 'My Plans', icon: 'calendar' },
  { to: '/dil', label: 'Language', icon: 'languages' },
  { to: '/cuzdan', label: 'Wallet', icon: 'wallet' },
  { to: '/kullanici', label: 'Profile', icon: 'user' },
]

function activeIndexFor(pathname: string) {
  const index = TABS.findIndex((tab) => tab.to === pathname)
  return index === -1 ? 0 : index
}

export default function BottomNav() {
  const { pathname } = useLocation()
  const languageSetupComplete = useAppStore((state) => state.languageSetupComplete)
  const activeIndex = activeIndexFor(pathname)
  const previousIndex = useRef(activeIndex)
  const [animation, setAnimation] = useState({
    key: 0,
    direction: 1,
    leaving: null as number | null,
  })

  useLayoutEffect(() => {
    const previous = previousIndex.current
    if (previous === activeIndex) return

    previousIndex.current = activeIndex
    const direction = activeIndex > previous ? 1 : -1

    setAnimation((current) => ({
      key: current.key + 1,
      direction,
      leaving: previous,
    }))

    const timer = window.setTimeout(() => {
      setAnimation((current) => ({ ...current, leaving: null }))
    }, 470)

    return () => window.clearTimeout(timer)
  }, [activeIndex])

  const stretch = animation.direction > 0 ? '7px' : '-7px'

  return (
    <nav aria-label="Main navigation" className="bottom-nav">
      <style>{`
        .bottom-nav__blob { min-width: 42px; min-height: 42px; }
        .bottom-nav { transition: transform 350ms ease, opacity 350ms ease; }
        body.language-setup nav.bottom-nav {
          display: block !important;
          pointer-events: none;
          opacity: 0;
          transform: translateY(100%);
        }
        @media (prefers-reduced-motion: reduce) {
          .bottom-nav { transition-duration: 0s; }
        }
      `}</style>
      <svg className="bottom-nav__defs" aria-hidden="true" focusable="false">
        <defs>
          <filter
            id="bottom-nav-goo"
            x="-30%"
            y="-40%"
            width="160%"
            height="180%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
          </filter>
        </defs>
      </svg>

      <div className="bottom-nav__goo" aria-hidden="true">
        <span className="bottom-nav__strip" />
        {animation.leaving !== null && animation.leaving !== activeIndex && (
          <span
            key={`leave-${animation.leaving}-${animation.key}`}
            className="bottom-nav__blob bottom-nav__blob--leave"
            style={
              {
                '--tab-index': animation.leaving,
                '--stretch': stretch,
              } as CSSProperties
            }
          />
        )}
        <span
          key={`active-${animation.key}`}
          className="bottom-nav__blob bottom-nav__blob--enter"
          style={
            {
              '--tab-index': activeIndex,
              '--stretch': stretch,
            } as CSSProperties
          }
        />
      </div>

      <div className="bottom-nav__icons">
        {TABS.map((tab) => {
          const active = pathname === tab.to
          const showBadge = tab.to === '/dil' && !languageSetupComplete
          return (
            <Link
              key={tab.to}
              to={tab.to}
              aria-label={showBadge ? `${tab.label}, setup pending` : tab.label}
              aria-current={active ? 'page' : undefined}
              data-tab={tab.to === '/dil' ? 'dil' : undefined}
              className="bottom-nav__link app-press"
            >
              <span className="relative inline-flex items-center justify-center">
                <Icon name={tab.icon} size={34} strokeWidth={active ? 2.15 : 1.75} />
                {showBadge && (
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: -4,
                      right: -6,
                      width: 14,
                      height: 14,
                      borderRadius: '999px',
                      background: '#ef4444',
                      boxShadow: '0 0 0 1.5px #f7f7f8',
                      color: '#ffffff',
                      fontSize: 10,
                      fontWeight: 800,
                      lineHeight: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      pointerEvents: 'none',
                    }}
                  >
                    !
                  </span>
                )}
              </span>
              <span className="bottom-nav__label">{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
