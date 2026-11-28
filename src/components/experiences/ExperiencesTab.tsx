import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronLeft, Search, SlidersHorizontal, X } from 'lucide-react'
import CityExperiences from './CityExperiences'
import type { ExperienceCity, ExperienceCountry } from '../../data/experiences'
import { EXPERIENCE_COUNTRIES, getCities } from '../../data/experiences'
import { useRemoteImage } from '../../utils/useRemoteImage'

type SortOrder = 'az' | 'za'
type ViewFilter = 'tumu' | 'gezilen'

function RadioRow({
  checked,
  label,
  onClick,
}: {
  checked: boolean
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onClick}
      className="flex w-full items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors active:bg-slate-100"
    >
      <span
        aria-hidden="true"
        className={`flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          checked ? 'border-teal-600' : 'border-slate-300'
        }`}
      >
        {checked && <span className="h-[7px] w-[7px] rounded-full bg-teal-600" />}
      </span>
      <span
        className={`flex-1 text-[12.5px] ${
          checked ? 'font-semibold text-slate-800' : 'font-medium text-slate-600'
        }`}
      >
        {label}
      </span>
    </button>
  )
}

function FilterPopover({
  sort,
  view,
  onSort,
  onView,
}: {
  sort: SortOrder
  view: ViewFilter
  onSort: (value: SortOrder) => void
  onView: (value: ViewFilter) => void
}) {
  return (
    <div className="absolute right-0 top-[calc(100%+0.5rem)] z-30 w-[14.5rem]">
      <div className="rounded-[20px] border border-white/80 bg-white/90 p-2.5 shadow-[0_18px_44px_-16px_rgba(15,23,42,0.5)] backdrop-blur-xl">
        <div role="radiogroup" aria-label="Sort">
          <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Sort
          </p>
          <RadioRow checked={sort === 'az'} label="A to Z" onClick={() => onSort('az')} />
          <RadioRow checked={sort === 'za'} label="Z to A" onClick={() => onSort('za')} />
        </div>
        <div className="my-1.5 h-px bg-slate-300/60" />
        <div role="radiogroup" aria-label="View">
          <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            View
          </p>
          <RadioRow
            checked={view === 'tumu'}
            label="Show all"
            onClick={() => onView('tumu')}
          />
          <RadioRow
            checked={view === 'gezilen'}
            label="Show visited"
            onClick={() => onView('gezilen')}
          />
        </div>
      </div>
    </div>
  )
}

const NATIVE_NAMES: Record<string, string> = {
  tr: 'Turkey',
  jp: '日本',
  fr: 'France',
  it: 'Italia',
  es: 'España',
  de: 'Deutschland',
  gr: 'Ελλάδα',
  gb: 'United Kingdom',
  us: 'United States',
  br: 'Brasil',
  eg: 'مِصر',
  ma: 'المغرب',
  in: 'भारत',
  th: 'ประเทศไทย',
  kr: '대한민국',
  pt: 'Portugal',
  nl: 'Nederland',
  at: 'Österreich',
  ch: 'Schweiz',
  mx: 'México',
  ar: 'Argentina',
  au: 'Australia',
  ca: 'Canada',
  cz: 'Česko',
}

function CountryRow({
  code,
  name,
  visited,
  onClick,
}: {
  code: string
  name: string
  visited: boolean
  onClick: () => void
}) {
  const native = NATIVE_NAMES[code]
  const showNative = native && native !== name
  return (
    <button
      type="button"
      onClick={onClick}
      className="app-press relative flex h-[78px] w-full items-center justify-between overflow-hidden rounded-2xl border border-white/40 bg-slate-800 text-left shadow-[0_12px_26px_-18px_rgba(15,23,42,0.7)]"
    >
      <img
        src={`https://flagcdn.com/w1280/${code}.png`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-black/15" />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.75),rgba(0,0,0,0))]"
      />
      <span className="relative min-w-0 flex-1 truncate pl-4 pr-2 text-[15px] font-bold leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]">
        {name}
        {showNative && (
          <span className="text-[12.5px] font-medium text-white/80"> / {native}</span>
        )}
      </span>
      <span
        className="relative mr-3 flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md"
        style={{
          backgroundColor: visited ? 'rgba(34,197,94,0.25)' : 'rgba(239,68,68,0.25)',
          borderColor: visited ? 'rgba(134,239,172,0.5)' : 'rgba(252,165,165,0.5)',
          color: visited ? '#4ADE80' : '#F87171',
        }}
      >
        {visited ? <Check size={11} strokeWidth={3} /> : <X size={11} strokeWidth={3} />}
        {visited ? 'Visited' : 'Not visited'}
      </span>
    </button>
  )
}

const CITY_PHOTO_QUERY: Record<string, string> = {
  istanbul: 'Istanbul',
  canakkale: 'Canakkale',
  konya: 'Konya',
  izmir: 'Izmir',
  nevsehir: 'Nevsehir',
  tokyo: 'Tokyo',
  kyoto: 'Kyoto',
  osaka: 'Osaka',
  paris: 'Paris',
  lyon: 'Lyon',
  nice: 'Nice',
  marsilya: 'Marseille',
  roma: 'Rome',
  floransa: 'Florence',
  venedik: 'Venice',
  milano: 'Milan',
  barselona: 'Barcelona',
  madrid: 'Madrid',
  sevilla: 'Seville',
  granada: 'Granada',
  berlin: 'Berlin',
  munih: 'Munich',
  hamburg: 'Hamburg',
  koln: 'Cologne',
  atina: 'Athens',
  selanik: 'Thessaloniki',
  santorini: 'Santorini',
  rodos: 'Rhodes',
  londra: 'London',
  edinburgh: 'Edinburgh',
  manchester: 'Manchester',
  oxford: 'Oxford',
  'new-york': 'New York',
  'los-angeles': 'Los Angeles',
  'san-francisco': 'San Francisco',
  chicago: 'Chicago',
  rio: 'Rio de Janeiro',
  'sao-paulo': 'Sao Paulo',
  salvador: 'Salvador',
  brasilia: 'Brasilia',
  kahire: 'Cairo',
  iskenderiye: 'Alexandria',
  luksor: 'Luxor',
  'sarm-el-seyh': 'Sharm El Sheikh',
  marakes: 'Marrakech',
  kazablanka: 'Casablanca',
  fes: 'Fez',
  tanca: 'Tangier',
  delhi: 'Delhi',
  mumbai: 'Mumbai',
  jaipur: 'Jaipur',
  agra: 'Agra',
  bangkok: 'Bangkok',
  'chiang-mai': 'Chiang Mai',
  phuket: 'Phuket',
  ayutthaya: 'Ayutthaya',
  seul: 'Seoul',
  busan: 'Busan',
  incheon: 'Incheon',
  jeju: 'Jeju',
  lizbon: 'Lisbon',
  porto: 'Porto',
  sintra: 'Sintra',
  funchal: 'Funchal',
  amsterdam: 'Amsterdam',
  rotterdam: 'Rotterdam',
  utrecht: 'Utrecht',
  lahey: 'The Hague',
  viyana: 'Vienna',
  salzburg: 'Salzburg',
  innsbruck: 'Innsbruck',
  graz: 'Graz',
  zurih: 'Zurich',
  cenevre: 'Geneva',
  luzern: 'Lucerne',
  bern: 'Bern',
  'mexico-city': 'Mexico City',
  cancun: 'Cancun',
  guadalajara: 'Guadalajara',
  oaxaca: 'Oaxaca',
  'buenos-aires': 'Buenos Aires',
  cordoba: 'Cordoba',
  mendoza: 'Mendoza',
  ushuaia: 'Ushuaia',
  sidney: 'Sydney',
  melbourne: 'Melbourne',
  brisbane: 'Brisbane',
  perth: 'Perth',
  toronto: 'Toronto',
  vancouver: 'Vancouver',
  montreal: 'Montreal',
  ottawa: 'Ottawa',
  prag: 'Prague',
  brno: 'Brno',
  'karlovy-vary': 'Karlovy Vary',
  'cesky-krumlov': 'Cesky Krumlov',
}

function GridCard({
  id,
  name,
  visited,
  onClick,
}: {
  id: string
  name: string
  lock: number
  visited: boolean
  onClick: () => void
}) {
  const englishName = CITY_PHOTO_QUERY[id] ?? name
  const photoUrl = useRemoteImage(englishName, name)
  return (
    <button
      type="button"
      onClick={onClick}
      className="app-press relative aspect-[4/3.4] overflow-hidden rounded-2xl border border-white/60 bg-[linear-gradient(135deg,#374151,#111827)] text-left shadow-[0_14px_28px_-18px_rgba(15,23,42,0.65)]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 scale-105 bg-cover bg-center bg-no-repeat transition-opacity duration-300"
        style={{
          backgroundImage: photoUrl ? `url("${photoUrl}")` : undefined,
          opacity: photoUrl ? 1 : 0,
        }}
      />
      <span aria-hidden="true" className="absolute inset-0 bg-[rgba(0,0,0,0.15)]" />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.75),rgba(0,0,0,0.1))]"
      />
      {visited && (
        <span className="absolute right-2 top-2 z-10 flex items-center gap-0.5 rounded-full bg-white/85 px-1.5 py-0.5 text-[9px] font-bold text-teal-700 backdrop-blur">
          <Check size={10} strokeWidth={3} />
          Visited
        </span>
      )}
      <span className="absolute inset-0 flex items-center justify-center px-2 text-center text-[26px] font-bold leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
        {name}
      </span>
    </button>
  )
}

function EmptyGrid() {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      <span className="glass glass--card flex h-14 w-14 items-center justify-center text-slate-400">
        <Search size={24} />
      </span>
      <p className="mt-3 text-[13.5px] font-semibold text-slate-600">No results found</p>
      <p className="mt-1 max-w-[15rem] text-[12px] leading-relaxed text-slate-400">
        Try changing your search or filters.
      </p>
    </div>
  )
}

export default function ExperiencesTab() {
  const [country, setCountry] = useState<ExperienceCountry | null>(null)
  const [city, setCity] = useState<ExperienceCity | null>(null)
  const [countryQuery, setCountryQuery] = useState('')
  const [cityQuery, setCityQuery] = useState('')
  const [sort, setSort] = useState<SortOrder>('az')
  const [view, setView] = useState<ViewFilter>('tumu')
  const [filterOpen, setFilterOpen] = useState(false)

  const rootRef = useRef<HTMLDivElement>(null)
  const filterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let node = rootRef.current?.parentElement
    while (node) {
      const style = window.getComputedStyle(node)
      if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
        node.scrollTo({ top: 0 })
        break
      }
      node = node.parentElement
    }
  }, [country?.id, city?.id])

  useEffect(() => {
    if (!filterOpen) return
    const handlePointerDown = (event: Event) => {
      if (!filterRef.current?.contains(event.target as Node)) {
        setFilterOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [filterOpen])

  const cities = useMemo(() => (country ? getCities(country.id) : []), [country])

  const countries = useMemo(() => {
    const needle = countryQuery.trim().toLocaleLowerCase('en')
    return EXPERIENCE_COUNTRIES.filter((item) => {
      if (view === 'gezilen' && !item.visited) return false
      if (needle && !item.name.toLocaleLowerCase('en').includes(needle)) return false
      return true
    }).sort((a, b) =>
      sort === 'az'
        ? a.name.localeCompare(b.name, 'en')
        : b.name.localeCompare(a.name, 'en'),
    )
  }, [countryQuery, view, sort])

  const visibleCities = useMemo(() => {
    const needle = cityQuery.trim().toLocaleLowerCase('en')
    return cities
      .filter((item) => {
        if (view === 'gezilen' && !item.visited) return false
        if (needle && !item.name.toLocaleLowerCase('en').includes(needle)) return false
        return true
      })
      .sort((a, b) =>
        sort === 'az'
          ? a.name.localeCompare(b.name, 'en')
          : b.name.localeCompare(a.name, 'en'),
      )
  }, [cities, cityQuery, view, sort])

  const goBack = () => {
    setFilterOpen(false)
    if (city) {
      setCity(null)
      return
    }
    if (country) {
      setCountry(null)
      setCityQuery('')
      return
    }
    setCountryQuery('')
    setSort('az')
    setView('tumu')
  }

  const levelKey = city ? `city-${city.id}` : country ? `country-${country.id}` : 'root'

  return (
    <div ref={rootRef} className="relative">
      {city ? (
        <div key={levelKey} className="page-fade">
          <CityExperiences city={city} country={country} onBack={() => setCity(null)} />
        </div>
      ) : (
        <div key={levelKey} className="page-fade">
          <div className="mb-3 flex items-center gap-2">
            {country && (
              <button
                type="button"
                aria-label="Back"
                onClick={goBack}
                className="glass glass--pill app-press flex h-9 w-9 shrink-0 items-center justify-center text-[#0a5e66]"
              >
                <ChevronLeft size={19} />
              </button>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-teal-700">
                {country ? country.name : 'Experiences'}
              </p>
              <h2 className="truncate text-[16px] font-bold tracking-tight text-slate-800">
                {country ? 'Select a city' : 'Select a country'}
              </h2>
            </div>
            <span className="app-chip shrink-0">
              {country ? `${visibleCities.length} cities` : `${countries.length} countries`}
            </span>
          </div>

          <div ref={filterRef}>
            <div className="relative">
              <div className="flex items-center gap-2">
                <div
                  className="glass glass--pill flex h-10 min-w-0 flex-1 items-center gap-2 px-3.5"
                  style={{
                    outline: 'none',
                    boxShadow: 'none',
                    WebkitTapHighlightColor: 'transparent',
                    transition: 'border-color 150ms ease',
                  }}
                >
                  <Search size={17} className="shrink-0 text-slate-500" />
                  <input
                    value={country ? cityQuery : countryQuery}
                    onChange={(event) =>
                      country ? setCityQuery(event.target.value) : setCountryQuery(event.target.value)
                    }
                    placeholder={country ? 'Search cities' : 'Search countries'}
                    aria-label={country ? 'Search cities' : 'Search countries'}
                    className="min-w-0 flex-1 bg-transparent text-[13.5px] font-medium text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-500"
                    style={{
                      outline: 'none',
                      boxShadow: 'none',
                      WebkitTapHighlightColor: 'transparent',
                    }}
                  />
                </div>
                <button
                  type="button"
                  aria-label="Filters"
                  aria-expanded={filterOpen}
                  onClick={() => setFilterOpen((open) => !open)}
                  className="glass glass--pill app-press relative flex h-10 shrink-0 items-center gap-1.5 px-3 text-[12.5px] font-semibold text-slate-700"
                >
                  <SlidersHorizontal size={16} />
                  Filters
                  {(sort !== 'az' || view !== 'tumu') && (
                    <span
                      aria-hidden="true"
                      className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-amber-500 ring-2 ring-white/80"
                    />
                  )}
                </button>
              </div>

              {filterOpen && (
                <FilterPopover
                  sort={sort}
                  view={view}
                  onSort={setSort}
                  onView={setView}
                />
              )}
            </div>

            <div
              className={
                country
                  ? 'mt-3.5 grid grid-cols-2 gap-2.5'
                  : 'mt-3.5 flex flex-col gap-2.5'
              }
            >
              {country
                ? visibleCities.map((item) => (
                    <GridCard
                      key={item.id}
                      id={item.id}
                      name={item.name}
                      lock={cities.findIndex((city) => city.id === item.id) + 1}
                      visited={item.visited}
                      onClick={() => {
                        setFilterOpen(false)
                        setCity(item)
                      }}
                    />
                  ))
                : countries.map((item) => (
                    <CountryRow
                      key={item.id}
                      code={item.code}
                      name={item.name}
                      visited={item.visited}
                      onClick={() => {
                        setFilterOpen(false)
                        setCityQuery('')
                        setCountry(item)
                      }}
                    />
                  ))}
            </div>

            {(country ? visibleCities.length === 0 : countries.length === 0) && <EmptyGrid />}
          </div>
        </div>
      )}
    </div>
  )
}
