import type { ReactNode } from 'react'

type SettingsSectionProps = {
  title?: string
  children: ReactNode
  className?: string
}

export default function SettingsSection({ title, children, className }: SettingsSectionProps) {
  return (
    <section className={className}>
      {title ? (
        <h2 className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A96A8]">
          {title}
        </h2>
      ) : null}
      <div className="glass glass--card overflow-hidden">
        <div className="flex flex-col [&>*+*]:border-t [&>*+*]:border-[#1E2A4A]/[0.06]">
          {children}
        </div>
      </div>
    </section>
  )
}
