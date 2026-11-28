import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export default function Portal({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<HTMLElement | null>(null)

  useEffect(() => {
    setTarget(document.getElementById('app-surface'))
  }, [])

  if (!target) return null

  return createPortal(children, target)
}
