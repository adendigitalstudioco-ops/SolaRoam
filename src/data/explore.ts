import type { IconName } from '../components/Icon'

export type ExploreCategory = 'tarihi' | 'etkinlik' | 'alisveris' | 'yemek'

export type ExploreSubcategory = 'muze' | 'kale' | 'anit' | 'genel'

export type ExploreSearchCategory = 'tarihi' | 'muze' | 'kale' | 'anit' | 'etkinlik' | 'kesfet'

export type ExploreFilters = {
  categories: ExploreCategory[]
  distanceKm: number | 'tumu'
  freeOnly: boolean
  openOnly: boolean
  origin?: { lat: number; lng: number }
}

export const DEFAULT_EXPLORE_FILTERS: ExploreFilters = {
  categories: [],
  distanceKm: 'tumu',
  freeOnly: false,
  openOnly: false,
}

export function isDefaultExploreFilters(filters: ExploreFilters): boolean {
  return (
    filters.categories.length === 0 &&
    filters.distanceKm === 'tumu' &&
    !filters.freeOnly &&
    !filters.openOnly
  )
}

export type ExploreProduct = {
  name: string
  priceTRY: number
}

export type ExploreItem = {
  id: string
  name: string
  category: ExploreCategory
  subcategory?: ExploreSubcategory
  subtype?: string
  date: string
  time: string
  openFrom?: string
  openTo?: string
  address: string
  priceTRY: number
  lat: number
  lng: number
  rating?: number
  reviewCount?: number
  image?: string
  products?: ExploreProduct[]
}

export const CATEGORY_META: Record<
  ExploreCategory,
  { label: string; color: string; icon: IconName }
> = {
  tarihi: { label: 'Historic', color: '#0E7C86', icon: 'landmark' },
  etkinlik: { label: 'Events', color: '#7C4DDB', icon: 'ticket' },
  alisveris: { label: 'Shopping', color: '#3B82C4', icon: 'shopping-bag' },
  yemek: { label: 'Restaurants', color: '#E8A33D', icon: 'utensils' },
}

export const FILTER_CATEGORIES: { id: ExploreCategory; label: string; icon: IconName }[] = [
  { id: 'tarihi', label: 'Historic', icon: 'landmark' },
  { id: 'yemek', label: 'Restaurants', icon: 'utensils' },
  { id: 'alisveris', label: 'Shopping', icon: 'shopping-bag' },
  { id: 'etkinlik', label: 'Events', icon: 'ticket' },
]

const SUBCATEGORY_LABELS: Record<ExploreSubcategory, string> = {
  muze: 'Museum',
  kale: 'Castle',
  anit: 'Monument',
  genel: 'Historic Building',
}

export function subtypeLabel(item: ExploreItem): string {
  if (item.subtype) return item.subtype
  if (item.subcategory) return SUBCATEGORY_LABELS[item.subcategory]
  return CATEGORY_META[item.category].label
}

const ISTANBUL_CENTER = { lat: 41.0082, lng: 28.9784 }

const CITY_CENTERS: Record<string, { lat: number; lng: number }> = {
  istanbul: ISTANBUL_CENTER,
  canakkale: { lat: 40.1467, lng: 26.4086 },
  izmir: { lat: 38.4237, lng: 27.1428 },
  ankara: { lat: 39.9334, lng: 32.8597 },
  konya: { lat: 37.8746, lng: 32.4932 },
  antalya: { lat: 36.8969, lng: 30.7133 },
  bursa: { lat: 40.1885, lng: 29.061 },
  nevsehir: { lat: 38.6244, lng: 34.7239 },
  mugla: { lat: 37.2153, lng: 28.3636 },
  trabzon: { lat: 41.0027, lng: 39.7168 },
  edirne: { lat: 41.6771, lng: 26.5557 },
  mardin: { lat: 37.3129, lng: 40.735 },
  sanliurfa: { lat: 37.1591, lng: 38.7969 },
  aydin: { lat: 37.8481, lng: 27.8456 },
  denizli: { lat: 37.7765, lng: 29.0864 },
  gaziantep: { lat: 37.0662, lng: 37.3833 },
  eskisehir: { lat: 39.7667, lng: 30.5256 },
  safranbolu: { lat: 41.2567, lng: 32.685 },
  van: { lat: 38.5012, lng: 43.3729 },
  bodrum: { lat: 37.0344, lng: 27.4305 },
  adana: { lat: 37.0, lng: 35.3213 },
  kayseri: { lat: 38.7312, lng: 35.4787 },
  samsun: { lat: 41.2867, lng: 36.33 },
  kars: { lat: 40.6013, lng: 43.0975 },
  amasya: { lat: 40.65, lng: 35.8331 },
}

export function getCityCenter(cityId: string | null | undefined): { lat: number; lng: number } {
  if (!cityId) return ISTANBUL_CENTER
  return CITY_CENTERS[cityId] ?? ISTANBUL_CENTER
}

type RawItem = {
  id: string
  name: string
  category: ExploreCategory
  subcategory?: ExploreSubcategory
  subtype?: string
  date: string
  time: string
  openFrom?: string
  openTo?: string
  district: string
  priceTRY: number
  lat: number
  lng: number
  rating?: number
  reviewCount?: number
  products?: ExploreProduct[]
}

const RAW_ITEMS: RawItem[] = [
  {
    id: 'ayasofya',
    name: 'Hagia Sophia',
    category: 'tarihi',
    subcategory: 'muze',
    date: 'Every day',
    time: '09:00 - 18:00',
    openFrom: '09:00',
    openTo: '18:00',
    district: 'Sultanahmet, Fatih',
    priceTRY: 450,
    lat: 41.0086,
    lng: 28.9802,
    rating: 4.8,
    reviewCount: 48200,
  },
  {
    id: 'topkapi',
    name: 'Topkapi Palace',
    category: 'tarihi',
    subcategory: 'muze',
    date: 'Every day except Tuesday',
    time: '09:00 - 17:00',
    openFrom: '09:00',
    openTo: '17:00',
    district: 'Cankurtaran, Fatih',
    priceTRY: 500,
    lat: 41.0115,
    lng: 28.9833,
    rating: 4.7,
    reviewCount: 31500,
  },
  {
    id: 'galata-kulesi',
    name: 'Galata Tower',
    category: 'tarihi',
    subcategory: 'kale',
    date: 'Every day',
    time: '09:00 - 22:00',
    openFrom: '09:00',
    openTo: '22:00',
    district: 'Bereketzade, Beyoglu',
    priceTRY: 350,
    lat: 41.0256,
    lng: 28.9741,
    rating: 4.5,
    reviewCount: 27400,
  },
  {
    id: 'yerebatan',
    name: 'Basilica Cistern',
    category: 'tarihi',
    subcategory: 'muze',
    date: 'Every day',
    time: '09:00 - 19:00',
    openFrom: '09:00',
    openTo: '19:00',
    district: 'Alemdar, Fatih',
    priceTRY: 400,
    lat: 41.0084,
    lng: 28.9779,
    rating: 4.6,
    reviewCount: 19800,
  },
  {
    id: 'truva-ati',
    name: 'Trojan Horse Replica',
    category: 'tarihi',
    subcategory: 'anit',
    date: 'Every day',
    time: '08:00 - 22:00',
    openFrom: '08:00',
    openTo: '22:00',
    district: 'Sultanahmet Square, Fatih',
    priceTRY: 0,
    lat: 41.0065,
    lng: 28.9764,
    rating: 4.2,
    reviewCount: 640,
  },
  {
    id: 'dolmabahce',
    name: 'Dolmabahce Palace',
    category: 'tarihi',
    subcategory: 'genel',
    date: 'Every day except Monday',
    time: '09:00 - 16:00',
    openFrom: '09:00',
    openTo: '16:00',
    district: 'Visnezade, Besiktas',
    priceTRY: 450,
    lat: 41.0392,
    lng: 29.0,
    rating: 4.6,
    reviewCount: 15300,
  },
  {
    id: 'sultanahmet-camii',
    name: 'Sultanahmet Mosque',
    category: 'tarihi',
    subcategory: 'genel',
    date: 'Every day',
    time: '09:00 - 18:00',
    openFrom: '09:00',
    openTo: '18:00',
    district: 'Sultanahmet, Fatih',
    priceTRY: 0,
    lat: 41.0054,
    lng: 28.9768,
    rating: 4.8,
    reviewCount: 52100,
  },
  {
    id: 'kiz-kulesi',
    name: "Maiden's Tower",
    category: 'tarihi',
    subcategory: 'kale',
    date: 'Every day',
    time: '09:00 - 20:00',
    openFrom: '09:00',
    openTo: '20:00',
    district: 'Salacak, Uskudar',
    priceTRY: 300,
    lat: 41.0211,
    lng: 29.0041,
    rating: 4.6,
    reviewCount: 22700,
  },
  {
    id: 'rumeli-hisari',
    name: 'Rumeli Fortress',
    category: 'tarihi',
    subcategory: 'kale',
    date: 'Every day except Monday',
    time: '09:00 - 17:00',
    openFrom: '09:00',
    openTo: '17:00',
    district: 'Rumelihisari, Sariyer',
    priceTRY: 130,
    lat: 41.0857,
    lng: 29.0567,
    rating: 4.4,
    reviewCount: 5100,
  },
  {
    id: 'alman-cesmesi',
    name: 'German Fountain',
    category: 'tarihi',
    subcategory: 'anit',
    date: 'Every day',
    time: 'Open 24 hours',
    district: 'Sultanahmet Square, Fatih',
    priceTRY: 0,
    lat: 41.0066,
    lng: 28.9767,
    rating: 4.1,
    reviewCount: 1200,
  },
  {
    id: 'bogaz-konseri',
    name: 'Sunset Concert on the Bosphorus',
    category: 'etkinlik',
    subtype: 'Concert',
    date: 'Jun 14, 2026',
    time: '20:00',
    openFrom: '20:00',
    openTo: '23:00',
    district: 'Harbiye, Sisli',
    priceTRY: 650,
    lat: 41.0455,
    lng: 28.993,
    rating: 4.7,
    reviewCount: 860,
  },
  {
    id: 'gastronomi-festivali',
    name: 'Karakoy Gastronomy Festival',
    category: 'etkinlik',
    subtype: 'Festival',
    date: 'Jun 6, 2026',
    time: '12:00 - 22:00',
    openFrom: '12:00',
    openTo: '22:00',
    district: 'Karakoy, Beyoglu',
    priceTRY: 180,
    lat: 41.026,
    lng: 28.977,
    rating: 4.5,
    reviewCount: 1240,
  },
  {
    id: 'caz-gecesi',
    name: 'Jazz Night · Salon IKSV',
    category: 'etkinlik',
    subtype: 'Concert',
    date: 'Jun 21, 2026',
    time: '21:00',
    openFrom: '21:00',
    openTo: '23:59',
    district: 'Sishane, Beyoglu',
    priceTRY: 520,
    lat: 41.0284,
    lng: 28.9767,
    rating: 4.8,
    reviewCount: 420,
  },
  {
    id: 'fotograf-sergisi',
    name: 'Istanbul Photography Exhibition',
    category: 'etkinlik',
    subtype: 'Exhibition',
    date: 'Jun 1 - 30, 2026',
    time: '10:00 - 20:00',
    openFrom: '10:00',
    openTo: '20:00',
    district: 'Galataport, Karakoy',
    priceTRY: 120,
    lat: 41.025,
    lng: 28.9825,
    rating: 4.4,
    reviewCount: 310,
  },
  {
    id: 'kapalicarsi',
    name: 'Grand Bazaar',
    category: 'alisveris',
    date: 'Every day except Sunday',
    time: '09:00 - 19:00',
    openFrom: '09:00',
    openTo: '19:00',
    district: 'Beyazit, Fatih',
    priceTRY: 950,
    lat: 41.0108,
    lng: 28.968,
    rating: 4.6,
    reviewCount: 41500,
    products: [
      { name: 'Hand-woven carpet', priceTRY: 18500 },
      { name: 'Copper cezve', priceTRY: 1250 },
      { name: 'Silk scarf', priceTRY: 950 },
    ],
  },
  {
    id: 'misir-carsisi',
    name: 'Spice Bazaar',
    category: 'alisveris',
    date: 'Every day',
    time: '08:00 - 19:30',
    openFrom: '08:00',
    openTo: '19:30',
    district: 'Eminonu, Fatih',
    priceTRY: 380,
    lat: 41.0165,
    lng: 28.9705,
    rating: 4.5,
    reviewCount: 28300,
    products: [
      { name: 'Turkish coffee (250 g)', priceTRY: 380 },
      { name: 'Box of Turkish delight', priceTRY: 420 },
      { name: 'Spice set', priceTRY: 560 },
    ],
  },
  {
    id: 'tophane-butik',
    name: 'Tophane Boutique',
    category: 'alisveris',
    date: 'Every day',
    time: '10:00 - 21:00',
    openFrom: '10:00',
    openTo: '21:00',
    district: 'Tophane, Beyoglu',
    priceTRY: 320,
    lat: 41.0262,
    lng: 28.977,
    rating: 4.5,
    reviewCount: 860,
    products: [
      { name: 'Handmade bag', priceTRY: 850 },
      { name: 'Ceramic mug', priceTRY: 320 },
      { name: 'Designer t-shirt', priceTRY: 450 },
    ],
  },
  {
    id: 'mumhane-tasarim',
    name: 'Mumhane Design',
    category: 'alisveris',
    date: 'Every day',
    time: '11:00 - 20:00',
    openFrom: '11:00',
    openTo: '20:00',
    district: 'Mumhane, Karakoy',
    priceTRY: 540,
    lat: 41.023,
    lng: 28.9735,
    rating: 4.4,
    reviewCount: 540,
    products: [
      { name: 'Silver necklace', priceTRY: 690 },
      { name: 'Leather wallet', priceTRY: 540 },
      { name: 'Felt notebook', priceTRY: 260 },
    ],
  },
  {
    id: 'karakoy-firin',
    name: 'Karakoy Bakery & Coffee',
    category: 'yemek',
    date: 'Every day',
    time: '07:30 - 21:00',
    openFrom: '07:30',
    openTo: '21:00',
    district: 'Kemankes, Karakoy',
    priceTRY: 95,
    lat: 41.0236,
    lng: 28.9745,
    rating: 4.7,
    reviewCount: 1890,
    products: [
      { name: 'Filter coffee', priceTRY: 95 },
      { name: 'Butter croissant', priceTRY: 120 },
      { name: 'Breakfast plate', priceTRY: 240 },
    ],
  },
  {
    id: 'galata-lokantasi',
    name: 'Galata Restaurant',
    category: 'yemek',
    date: 'Every day',
    time: '11:30 - 23:00',
    openFrom: '11:30',
    openTo: '23:00',
    district: 'Galata, Beyoglu',
    priceTRY: 260,
    lat: 41.0247,
    lng: 28.9738,
    rating: 4.6,
    reviewCount: 2340,
    products: [
      { name: 'Soup of the day', priceTRY: 85 },
      { name: 'Main course', priceTRY: 260 },
      { name: 'Dessert', priceTRY: 110 },
    ],
  },
  {
    id: 'kemankes-meyhane',
    name: 'Kemankes Tavern',
    category: 'yemek',
    date: 'Every day except Monday',
    time: '18:00 - 01:00',
    openFrom: '18:00',
    openTo: '01:00',
    district: 'Kemankes, Karakoy',
    priceTRY: 340,
    lat: 41.0243,
    lng: 28.9755,
    rating: 4.6,
    reviewCount: 1580,
    products: [
      { name: 'Meze platter', priceTRY: 340 },
      { name: 'Grilled fish', priceTRY: 520 },
      { name: 'House wine (glass)', priceTRY: 180 },
    ],
  },
  {
    id: 'karakoy-kahve',
    name: 'Karakoy Coffee Workshop',
    category: 'yemek',
    date: 'Every day',
    time: '08:00 - 22:00',
    openFrom: '08:00',
    openTo: '22:00',
    district: 'Mumhane, Karakoy',
    priceTRY: 70,
    lat: 41.0228,
    lng: 28.9748,
    rating: 4.8,
    reviewCount: 2760,
    products: [
      { name: 'Espresso', priceTRY: 70 },
      { name: 'Latte', priceTRY: 105 },
      { name: 'Cheesecake', priceTRY: 130 },
    ],
  },
]

export function getExploreItems(cityId: string | null | undefined, cityName: string): ExploreItem[] {
  const center = getCityCenter(cityId)
  const isIstanbul = !cityId || cityId === 'istanbul'
  return RAW_ITEMS.map((item) => ({
    id: item.id,
    name: item.name,
    category: item.category,
    date: item.date,
    time: item.time,
    address: `${cityName}, ${item.district}`,
    priceTRY: item.priceTRY,
    lat: isIstanbul ? item.lat : center.lat + (item.lat - ISTANBUL_CENTER.lat),
    lng: isIstanbul ? item.lng : center.lng + (item.lng - ISTANBUL_CENTER.lng),
    rating: item.rating,
    reviewCount: item.reviewCount,
    products: item.products,
    subcategory: item.subcategory,
    subtype: item.subtype,
    openFrom: item.openFrom,
    openTo: item.openTo,
  }))
}

export const SEARCH_CATEGORIES: {
  id: ExploreSearchCategory
  label: string
  icon: IconName
}[] = [
  { id: 'tarihi', label: 'Historic Sites', icon: 'landmark' },
  { id: 'muze', label: 'Museums', icon: 'landmark' },
  { id: 'kale', label: 'Castles', icon: 'map-pin' },
  { id: 'anit', label: 'Monuments', icon: 'star' },
  { id: 'etkinlik', label: 'Events', icon: 'ticket' },
  { id: 'kesfet', label: 'Explore', icon: 'compass' },
]

export function distanceKm(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number },
): number {
  const earthRadius = 6371
  const dLat = ((to.lat - from.lat) * Math.PI) / 180
  const dLng = ((to.lng - from.lng) * Math.PI) / 180
  const lat1 = (from.lat * Math.PI) / 180
  const lat2 = (to.lat * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function parseMinutes(value: string): number | null {
  const match = value.trim().match(/^(\d{1,2}):(\d{2})$/)
  if (!match) return null
  const hours = Number(match[1])
  const minutes = Number(match[2])
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return null
  return hours * 60 + minutes
}

export function isOpenNow(place: ExploreItem, at: Date = new Date()): boolean {
  if (!place.openFrom || !place.openTo) return true
  const from = parseMinutes(place.openFrom)
  const to = parseMinutes(place.openTo)
  if (from === null || to === null) return true
  const now = at.getHours() * 60 + at.getMinutes()
  if (from <= to) return now >= from && now < to
  return now >= from || now < to
}

export function applyFilters(places: ExploreItem[], filters: ExploreFilters): ExploreItem[] {
  return places.filter((place) => {
    if (filters.categories.length > 0 && !filters.categories.includes(place.category)) {
      return false
    }
    if (filters.freeOnly && place.priceTRY !== 0) return false
    if (filters.openOnly && !isOpenNow(place)) return false
    if (filters.distanceKm !== 'tumu' && filters.origin) {
      if (distanceKm(filters.origin, place) > filters.distanceKm) return false
    }
    return true
  })
}
