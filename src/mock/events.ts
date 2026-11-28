export type EventType = 'Konser' | 'Festival' | 'Pazar' | 'Sergi'

export type CityEvent = {
  id: string
  title: string
  type: EventType
  date: string
  time: string
  placeId: string
  placeName: string
  lat: number
  lng: number
  desc: string
}

function isoOffset(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

export const EVENTS: CityEvent[] = [
  {
    id: 'ev-konser-bogaz',
    title: 'Sunset Concert on the Bosphorus',
    type: 'Konser',
    date: isoOffset(0),
    time: '19:30',
    placeId: 'kizkulesi',
    placeName: "Maiden's Tower",
    lat: 41.0211,
    lng: 29.0041,
    desc: 'An acoustic sunset concert with views of the Maiden’s Tower.',
  },
  {
    id: 'ev-festival-karakoy',
    title: 'Karakoy Street Festival',
    type: 'Festival',
    date: isoOffset(0),
    time: '14:00',
    placeId: 'karakoy-firin',
    placeName: 'Karakoy',
    lat: 41.0236,
    lng: 28.9745,
    desc: 'A street festival full of local cafes, music groups, and workshops.',
  },
  {
    id: 'ev-pazar-kadikoy',
    title: 'Kadikoy Antique Market',
    type: 'Pazar',
    date: isoOffset(1),
    time: '10:00',
    placeId: 'kadikoy-boga',
    placeName: 'Kadikoy',
    lat: 40.9909,
    lng: 29.0257,
    desc: 'A market where antique objects, records, and handmade goods come together.',
  },
  {
    id: 'ev-sergi-topkapi',
    title: 'History Exhibition at Topkapi',
    type: 'Sergi',
    date: isoOffset(2),
    time: '11:00',
    placeId: 'topkapi',
    placeName: 'Topkapi Palace',
    lat: 41.0115,
    lng: 28.9833,
    desc: 'A special exhibition featuring rare artifacts from the Ottoman era.',
  },
  {
    id: 'ev-konser-galata',
    title: 'Galata Jazz Night',
    type: 'Konser',
    date: isoOffset(4),
    time: '21:00',
    placeId: 'galata',
    placeName: 'Galata Tower',
    lat: 41.0256,
    lng: 28.9741,
    desc: 'A live performance by a local jazz ensemble with tower views.',
  },
  {
    id: 'ev-pazar-sultanahmet',
    title: 'Sultanahmet Handicrafts Market',
    type: 'Pazar',
    date: isoOffset(6),
    time: '09:30',
    placeId: 'sultanahmet',
    placeName: 'Sultanahmet',
    lat: 41.0054,
    lng: 28.9768,
    desc: 'A market showcasing traditional handicrafts and gift items.',
  },
]
