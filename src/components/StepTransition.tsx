import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

type Direction = 'forward' | 'back'

const REVEAL_SELECTOR = 'h1, h2, h3, h4, p, button, .glass-card, .glass, [data-reveal]'
const TRANSITION_MS = 450
const OUTGOING_MS = 460
export const ANIMATIONS_ENABLED = true

export function StaggerReveal({
  children,
  className = 'flex min-h-0 flex-1 flex-col',
  startDelay = TRANSITION_MS,
  reveal = true,
}: {
  children: ReactNode
  className?: string
  startDelay?: number
  reveal?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || !reveal) return

    let nodes: HTMLElement[] = []

    const timer = window.setTimeout(() => {
      nodes = Array.from(root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)).filter((el) => {
        if (el.offsetParent === null) return false
        const parent = el.parentElement?.closest(REVEAL_SELECTOR)
        return !parent || !root.contains(parent)
      })

      nodes.forEach((el, index) => {
        el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 90}ms`)
        el.classList.add('reveal-item')
      })
    }, startDelay)

    return () => {
      window.clearTimeout(timer)
      nodes.forEach((el) => {
        el.classList.remove('reveal-item')
        el.style.removeProperty('--reveal-delay')
      })
    }
  }, [startDelay, reveal])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

function AnimatedStepTransition({
  step,
  direction,
  reveal,
  children,
}: {
  step: number
  direction: Direction
  reveal: boolean
  children: ReactNode
}) {
  const [outgoing, setOutgoing] = useState<ReactNode>(null)
  const [outgoingDirection, setOutgoingDirection] = useState<Direction>('forward')
  const previous = useRef({ step, node: children })
  const timer = useRef<number | undefined>(undefined)

  useLayoutEffect(() => {
    if (previous.current.step === step) {
      previous.current.node = children
      return
    }

    setOutgoing(previous.current.node)
    setOutgoingDirection(direction)
    previous.current = { step, node: children }

    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOutgoing(null), OUTGOING_MS)
  }, [step, direction, children])

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  return (
    <div className="relative mt-1 min-h-0 flex-1 overflow-hidden">
      {outgoing && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 flex min-h-0 flex-col ${
            outgoingDirection === 'forward' ? 'step-exit-forward' : 'step-exit-back'
          }`}
        >
          {outgoing}
        </div>
      )}

      <div
        key={step}
        tabIndex={0}
        className={`absolute inset-0 flex min-h-0 flex-col overflow-x-hidden overflow-y-auto overscroll-contain ${
          direction === 'forward' ? 'step-enter-forward' : 'step-enter-back'
        }`}
      >
        <StaggerReveal reveal={reveal} className="flex min-h-full flex-1 flex-col">
          {children}
        </StaggerReveal>
      </div>
    </div>
  )
}

export default function StepTransition({
  step,
  direction,
  reveal = true,
  children,
}: {
  step: number
  direction: Direction
  reveal?: boolean
  children: ReactNode
}) {
  if (!ANIMATIONS_ENABLED) {
    return (
      <div className="relative mt-1 flex min-h-0 flex-1 flex-col">{children}</div>
    )
  }

  return (
    <AnimatedStepTransition step={step} direction={direction} reveal={reveal}>
      {children}
    </AnimatedStepTransition>
  )
}
