export type PlanCategory = 'tur' | 'muze' | 'yemek' | 'ulasim' | 'alisveris'

export type PlanItem = {
  id: string
  date: string
  time: string
  title: string
  placeName: string
  category: PlanCategory
  reminder: boolean
  placeId?: string
  lat: number
  lng: number
}

export type ReservationKind = 'otel' | 'ucus' | 'arac' | 'restoran' | 'bilet' | 'mekan'

export type Reservation = {
  id: string
  kind: ReservationKind
  title: string
  location: string
  code: string
  checkIn?: string
  checkOut?: string
  room?: string
  departTime?: string
  arriveTime?: string
  gate?: string
  seat?: string
  transport?: 'Plane' | 'Train' | 'Bus'
  flightNo?: string
  date?: string
  time?: string
  table?: string
  plate?: string
}

export const PLAN_CATEGORY_LABELS: Record<PlanCategory, string> = {
  tur: 'Tour',
  muze: 'Museum',
  yemek: 'Food',
  ulasim: 'Transport',
  alisveris: 'Shopping',
}

export const RESERVATION_KIND_LABELS: Record<string, string> = {
  otel: 'Hotel',
  ucus: 'Flight',
  arac: 'Car',
  restoran: 'Restaurant',
  bilet: 'Ticket',
  mekan: 'Venue',
}

export const PLAN_ITEMS: PlanItem[] = [
  {
    id: 'plan-sultanahmet',
    date: '2026-12-12',
    time: '09:30',
    title: 'Hagia Sophia Tour',
    placeName: 'Sultanahmet Mosque',
    category: 'tur',
    reminder: true,
    placeId: 'sultanahmet',
    lat: 41.0054,
    lng: 28.9768,
  },
  {
    id: 'plan-yerebatan',
    date: '2026-12-12',
    time: '13:00',
    title: 'Basilica Cistern visit',
    placeName: 'Basilica Cistern',
    category: 'muze',
    reminder: false,
    placeId: 'yerebatan',
    lat: 41.0084,
    lng: 28.9779,
  },
  {
    id: 'plan-galata-yemek',
    date: '2026-12-12',
    time: '19:30',
    title: 'Dinner in Galata',
    placeName: 'Galata Restaurant',
    category: 'yemek',
    reminder: true,
    placeId: 'galata-lokantasi',
    lat: 41.0247,
    lng: 28.9738,
  },
  {
    id: 'plan-topkapi',
    date: '2026-12-13',
    time: '10:00',
    title: 'Topkapi Palace tour',
    placeName: 'Topkapi Palace',
    category: 'muze',
    reminder: true,
    placeId: 'topkapi',
    lat: 41.0115,
    lng: 28.9833,
  },
  {
    id: 'plan-galata-kule',
    date: '2026-12-13',
    time: '15:30',
    title: 'Galata Tower observation deck',
    placeName: 'Galata Tower',
    category: 'tur',
    reminder: false,
    placeId: 'galata',
    lat: 41.0256,
    lng: 28.9741,
  },
  {
    id: 'plan-kemankes',
    date: '2026-12-13',
    time: '20:00',
    title: 'Meze evening',
    placeName: 'Kemankes Tavern',
    category: 'yemek',
    reminder: false,
    placeId: 'kemankes-meyhane',
    lat: 41.0243,
    lng: 28.9755,
  },
  {
    id: 'plan-roma-ucus',
    date: '2026-12-14',
    time: '08:45',
    title: 'Istanbul → Rome flight',
    placeName: 'Sabiha Gokcen Airport',
    category: 'ulasim',
    reminder: true,
    lat: 40.8986,
    lng: 29.3092,
  },
]

export const RESERVATIONS: Reservation[] = [
  {
    id: 'res-pera',
    kind: 'otel',
    title: 'Pera Palas Hotel',
    location: 'Beyoglu, Istanbul',
    checkIn: 'Dec 12',
    checkOut: 'Dec 15',
    room: 'Room 304',
    code: 'PP-48213',
  },
  {
    id: 'res-roma-ucus',
    kind: 'ucus',
    title: 'IST → ADB, TK 2314',
    location: 'Sabiha Gokcen → Adnan Menderes',
    departTime: '08:40',
    arriveTime: '09:55',
    gate: 'Gate B12',
    seat: '14A',
    code: 'PNR 7QK2',
  },
  {
    id: 'res-mikla',
    kind: 'restoran',
    title: 'Mikla Restaurant',
    location: 'Beyoglu, Istanbul',
    date: 'Dec 12',
    time: '20:30',
    table: 'Table 7',
    code: 'MK-2291',
  },
]

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

function parseIsoDate(iso: string): Date | null {
  const parts = iso.split('-').map(Number)
  if (parts.length !== 3 || parts.some((value) => Number.isNaN(value))) return null
  const [year, month, day] = parts
  if (!year || !month || !day) return null
  return new Date(year, month - 1, day)
}

export function dayLabel(iso: string): string {
  const date = parseIsoDate(iso)
  if (!date) return iso
  return `${date.getDate()} ${MONTHS[date.getMonth()]} ${WEEKDAYS[date.getDay()]}`
}

export function shortDateTR(iso: string): string {
  const date = parseIsoDate(iso)
  if (!date) return iso
  return `${date.getDate()} ${SHORT_MONTHS[date.getMonth()]}`
}

export function todayISO(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function startTime(value: string): string {
  const match = value.match(/(\d{1,2}:\d{2})/)
  return match ? match[1] : '10:00'
}
