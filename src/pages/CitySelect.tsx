import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import { APP_NAME } from '../config/demo'
import { CITIES, findCity } from '../data/cities'
import { useAppStore } from '../store/useAppStore'
import { normalizeTr } from '../utils/text'

export default function CitySelect() {
  const navigate = useNavigate()
  const setCity = useAppStore((s) => s.setCity)
  const setSkippedSetup = useAppStore((s) => s.setSkippedSetup)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = normalizeTr(query.trim())
    if (!q) return CITIES
    return CITIES.filter(
      (city) => normalizeTr(city.name).includes(q) || normalizeTr(city.region).includes(q),
    )
  }, [query])

  const chooseCity = (cityId: string) => {
    const city = CITIES.find((item) => item.id === cityId)
    if (!city) return
    setCity(city)
    navigate('/')
  }

  const skip = () => {
    const city = findCity('istanbul') ?? CITIES[0]
    setSkippedSetup(true)
    if (city) setCity(city)
    navigate('/')
  }

  return (
    <div className="page-enter flex min-h-0 flex-1 flex-col px-5 pt-[calc(var(--safe-top)+0.5rem)] pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
      <header className="shrink-0">
        <div className="flex items-start justify-between gap-3">
          <p className="app-eyebrow">{APP_NAME}</p>
          <button
            type="button"
            onClick={skip}
            className="app-press -mt-0.5 shrink-0 rounded-full border border-white/70 bg-white/55 px-3 py-1.5 text-[12px] font-semibold text-[#0A5E66] outline-none [-webkit-tap-highlight-color:transparent]"
          >
            Skip
          </button>
        </div>
        <h1 className="app-title mt-2 text-[2.2rem]">Select City</h1>
        <p className="app-muted mt-2 text-sm leading-relaxed">
          Choose the city where you want to start exploring. Your route and memory cards will be
          prepared for this city.
        </p>

        <div className="glass glass--pill mt-5 flex h-[52px] items-center gap-3 px-4">
          <Icon name="search" size={18} className="shrink-0 text-[#4E6062]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search city"
            aria-label="Search city"
            className="h-full min-w-0 flex-1 bg-transparent text-[15px] font-medium text-[#1C2A2C] placeholder:text-[#8A9697] outline-none"
            style={{
              outline: 'none',
              boxShadow: 'none',
              WebkitTapHighlightColor: 'transparent',
            }}
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="app-press flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/55 text-[#4E6062]"
            >
              <Icon name="x" size={14} />
            </button>
          )}
        </div>
      </header>

      <div className="mt-4 flex shrink-0 items-center justify-between px-1">
        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A9697] uppercase">
          {query.trim() ? 'Results' : 'All cities'}
        </span>
        <span className="text-[11px] font-semibold text-[#8A9697]">{filtered.length} cities</span>
      </div>

      <div tabIndex={0} className="mt-3 min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain pr-0.5 outline-none">
        <div className="space-y-2.5 pb-2">
          {filtered.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() => chooseCity(city.id)}
              className="glass glass--card app-press flex w-full items-center gap-3 px-4 py-3.5 text-left"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-semibold tracking-[-0.01em] text-[#1C2A2C]">
                  {city.name}
                </span>
                <span className="mt-0.5 block truncate text-[12px] font-medium text-[#6B7A7B]">
                  {city.region}
                </span>
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/55 text-[#0A5E66]">
                <Icon name="chevron-right" size={16} />
              </span>
            </button>
          ))}

          {filtered.length === 0 && (
            <div className="glass glass--card mt-2 px-5 py-8 text-center">
              <p className="text-sm font-semibold text-[#1C2A2C]">No cities found</p>
              <p className="app-muted mt-1 text-xs leading-relaxed">
                Try a different city or region name.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
