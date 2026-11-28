import Icon, { type IconName } from './Icon'

type PlaceholderScreenProps = {
  eyebrow: string
  title: string
  description: string
  icon: IconName
  chip?: string
  chipIcon?: IconName
}

export default function PlaceholderScreen({
  eyebrow,
  title,
  description,
  icon,
  chip,
  chipIcon = 'map-pin',
}: PlaceholderScreenProps) {
  return (
    <section className="flex min-h-full flex-col">
      <header className="shrink-0">
        <p className="app-eyebrow">{eyebrow}</p>
        <h1 className="app-title mt-2 text-[2rem]">{title}</h1>
        {chip && (
          <span className="app-chip mt-3">
            <Icon name={chipIcon} size={14} />
            {chip}
          </span>
        )}
      </header>

      <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
        <span className="glass glass--card flex h-20 w-20 items-center justify-center text-[#0E7C86]">
          <Icon name={icon} size={30} />
        </span>
        <p className="mt-5 text-[11px] font-semibold tracking-[0.24em] text-[#9AA4A4] uppercase">
          Coming soon
        </p>
        <p className="app-muted mt-2 max-w-[16rem] text-sm leading-relaxed">{description}</p>
      </div>
    </section>
  )
}
