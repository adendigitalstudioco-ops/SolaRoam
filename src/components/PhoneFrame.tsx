import { useEffect, type ReactNode } from 'react'

function isScrollable(element: HTMLElement) {
  const style = window.getComputedStyle(element)
  return (
    /(auto|scroll)/.test(style.overflowY) &&
    style.visibility !== 'hidden' &&
    element.scrollHeight > element.clientHeight + 1
  )
}

function scrollableAncestor(start: Element | null) {
  let element = start instanceof HTMLElement ? start : null
  while (element && element !== document.body) {
    if (isScrollable(element)) return element
    element = element.parentElement
  }
  return null
}

function firstVisibleScrollable() {
  const regions = document.querySelectorAll<HTMLElement>(
    '.app-tab-scroll, [data-scroll-region], [tabindex="0"]',
  )
  for (const region of regions) {
    if (region.getClientRects().length > 0 && isScrollable(region)) return region
  }
  return null
}

export default function PhoneFrame({ children }: { children: ReactNode }) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target as HTMLElement | null
      if (
        target?.isContentEditable ||
        (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      ) {
        return
      }

      const container =
        scrollableAncestor(document.activeElement) ?? firstVisibleScrollable()
      if (!container) return

      const page = Math.max(120, container.clientHeight * 0.85)
      let top: number | null = null
      switch (event.key) {
        case 'ArrowDown':
          top = 72
          break
        case 'ArrowUp':
          top = -72
          break
        case 'PageDown':
          top = page
          break
        case 'PageUp':
          top = -page
          break
        case 'Home':
          container.scrollTo({ top: 0, behavior: 'smooth' })
          event.preventDefault()
          return
        case 'End':
          container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' })
          event.preventDefault()
          return
        default:
          return
      }

      event.preventDefault()
      container.scrollBy({ top, behavior: 'smooth' })
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center bg-[#e7e3dc]">
      <div className="relative h-[100dvh] w-full overflow-hidden bg-[#07060f] text-[#1c2a2c] min-[500px]:h-[844px] min-[500px]:max-h-[calc(100dvh-1.5rem)] min-[500px]:w-[408px] min-[500px]:rounded-[2.5rem] min-[500px]:border-[6px] min-[500px]:border-slate-800 min-[500px]:shadow-2xl">
        <div
          className="absolute inset-0 flex h-full w-full flex-col overflow-hidden rounded-none bg-[#07060f] min-[500px]:rounded-[calc(2.5rem_-_6px)]"
          style={{ background: 'var(--bg)', transform: 'translateZ(0)', isolation: 'isolate' }}
        >
          {children}
        </div>
        <div className="pointer-events-none absolute top-0 left-1/2 z-[200] hidden h-[30px] w-[160px] -translate-x-1/2 items-center justify-center gap-3 rounded-b-[18px] bg-black min-[500px]:flex">
          <span className="h-[4px] w-[46px] rounded-full bg-[#0b0d12] ring-1 ring-white/10" />
          <span className="relative h-[9px] w-[9px] rounded-full bg-[#0d1018] ring-1 ring-white/15">
            <span className="absolute inset-[2px] rounded-full bg-[#16203a]" />
          </span>
        </div>
      </div>
    </div>
  )
}
