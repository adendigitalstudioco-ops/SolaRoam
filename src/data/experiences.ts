import type { ExploreCategory } from './explore'

export type ExperienceCountry = {
  id: string
  code: string
  name: string
  visited: boolean
}

export type ExperienceCity = {
  id: string
  name: string
  visited: boolean
}

export type ExperiencePlace = {
  id: string
  name: string
  district: string
  category: ExploreCategory
  rating: number
  note: string
  lat: number
  lng: number
  photos: number[]
}

export type ExperienceRoutePoint = {
  lat: number
  lng: number
}

export type ExperienceRoute = {
  id: string
  title: string
  date: string
  distanceKm: number
  startTime: string
  endTime: string
  stops: string[]
  path: ExperienceRoutePoint[]
}

export type ExperiencePhoto = {
  id: string
  placeName: string
  district: string
  date: string
  time: string
  tone: number
}

export type CityExperienceData = {
  places: ExperiencePlace[]
  routes: ExperienceRoute[]
  photos: ExperiencePhoto[]
}

export const EXPERIENCE_COUNTRIES: ExperienceCountry[] = [
  { id: 'tr', code: 'tr', name: 'Turkey', visited: true },
  { id: 'jp', code: 'jp', name: 'Japan', visited: false },
  { id: 'fr', code: 'fr', name: 'France', visited: false },
  { id: 'it', code: 'it', name: 'Italy', visited: true },
  { id: 'es', code: 'es', name: 'Spain', visited: true },
  { id: 'de', code: 'de', name: 'Germany', visited: false },
  { id: 'gr', code: 'gr', name: 'Greece', visited: true },
  { id: 'gb', code: 'gb', name: 'United Kingdom', visited: true },
  { id: 'us', code: 'us', name: 'United States', visited: false },
  { id: 'br', code: 'br', name: 'Brazil', visited: false },
  { id: 'eg', code: 'eg', name: 'Egypt', visited: true },
  { id: 'ma', code: 'ma', name: 'Morocco', visited: false },
  { id: 'in', code: 'in', name: 'India', visited: false },
  { id: 'th', code: 'th', name: 'Thailand', visited: false },
  { id: 'kr', code: 'kr', name: 'South Korea', visited: false },
  { id: 'pt', code: 'pt', name: 'Portugal', visited: false },
  { id: 'nl', code: 'nl', name: 'Netherlands', visited: false },
  { id: 'at', code: 'at', name: 'Austria', visited: false },
  { id: 'ch', code: 'ch', name: 'Switzerland', visited: false },
  { id: 'mx', code: 'mx', name: 'Mexico', visited: false },
  { id: 'ar', code: 'ar', name: 'Argentina', visited: false },
  { id: 'au', code: 'au', name: 'Australia', visited: false },
  { id: 'ca', code: 'ca', name: 'Canada', visited: false },
  { id: 'cz', code: 'cz', name: 'Czechia', visited: false },
]

export const EXPERIENCE_CITIES: Record<string, ExperienceCity[]> = {
  tr: [
    { id: 'istanbul', name: 'Istanbul', visited: true },
    { id: 'canakkale', name: 'Canakkale', visited: true },
    { id: 'konya', name: 'Konya', visited: false },
    { id: 'izmir', name: 'Izmir', visited: false },
    { id: 'nevsehir', name: 'Nevsehir', visited: false },
  ],
  jp: [
    { id: 'tokyo', name: 'Tokyo', visited: false },
    { id: 'kyoto', name: 'Kyoto', visited: false },
    { id: 'osaka', name: 'Osaka', visited: false },
  ],
  fr: [
    { id: 'paris', name: 'Paris', visited: false },
    { id: 'lyon', name: 'Lyon', visited: false },
    { id: 'nice', name: 'Nice', visited: false },
    { id: 'marsilya', name: 'Marseille', visited: false },
  ],
  it: [
    { id: 'roma', name: 'Rome', visited: true },
    { id: 'floransa', name: 'Florence', visited: false },
    { id: 'venedik', name: 'Venice', visited: false },
    { id: 'milano', name: 'Milan', visited: false },
  ],
  es: [
    { id: 'barselona', name: 'Barcelona', visited: true },
    { id: 'madrid', name: 'Madrid', visited: false },
    { id: 'sevilla', name: 'Seville', visited: false },
    { id: 'granada', name: 'Granada', visited: false },
  ],
  de: [
    { id: 'berlin', name: 'Berlin', visited: false },
    { id: 'munih', name: 'Munich', visited: false },
    { id: 'hamburg', name: 'Hamburg', visited: false },
    { id: 'koln', name: 'Cologne', visited: false },
  ],
  gr: [
    { id: 'atina', name: 'Athens', visited: true },
    { id: 'selanik', name: 'Thessaloniki', visited: false },
    { id: 'santorini', name: 'Santorini', visited: false },
    { id: 'rodos', name: 'Rhodes', visited: false },
  ],
  gb: [
    { id: 'londra', name: 'London', visited: true },
    { id: 'edinburgh', name: 'Edinburgh', visited: false },
    { id: 'manchester', name: 'Manchester', visited: false },
    { id: 'oxford', name: 'Oxford', visited: false },
  ],
  us: [
    { id: 'new-york', name: 'New York', visited: false },
    { id: 'los-angeles', name: 'Los Angeles', visited: false },
    { id: 'san-francisco', name: 'San Francisco', visited: false },
    { id: 'chicago', name: 'Chicago', visited: false },
  ],
  br: [
    { id: 'rio', name: 'Rio de Janeiro', visited: false },
    { id: 'sao-paulo', name: 'Sao Paulo', visited: false },
    { id: 'salvador', name: 'Salvador', visited: false },
    { id: 'brasilia', name: 'Brasilia', visited: false },
  ],
  eg: [
    { id: 'kahire', name: 'Cairo', visited: true },
    { id: 'iskenderiye', name: 'Alexandria', visited: false },
    { id: 'luksor', name: 'Luxor', visited: false },
    { id: 'sarm-el-seyh', name: 'Sharm El Sheikh', visited: false },
  ],
  ma: [
    { id: 'marakes', name: 'Marrakech', visited: false },
    { id: 'kazablanka', name: 'Casablanca', visited: false },
    { id: 'fes', name: 'Fez', visited: false },
    { id: 'tanca', name: 'Tangier', visited: false },
  ],
  in: [
    { id: 'delhi', name: 'Delhi', visited: false },
    { id: 'mumbai', name: 'Mumbai', visited: false },
    { id: 'jaipur', name: 'Jaipur', visited: false },
    { id: 'agra', name: 'Agra', visited: false },
  ],
  th: [
    { id: 'bangkok', name: 'Bangkok', visited: false },
    { id: 'chiang-mai', name: 'Chiang Mai', visited: false },
    { id: 'phuket', name: 'Phuket', visited: false },
    { id: 'ayutthaya', name: 'Ayutthaya', visited: false },
  ],
  kr: [
    { id: 'seul', name: 'Seoul', visited: false },
    { id: 'busan', name: 'Busan', visited: false },
    { id: 'incheon', name: 'Incheon', visited: false },
    { id: 'jeju', name: 'Jeju', visited: false },
  ],
  pt: [
    { id: 'lizbon', name: 'Lisbon', visited: false },
    { id: 'porto', name: 'Porto', visited: false },
    { id: 'sintra', name: 'Sintra', visited: false },
    { id: 'funchal', name: 'Funchal', visited: false },
  ],
  nl: [
    { id: 'amsterdam', name: 'Amsterdam', visited: false },
    { id: 'rotterdam', name: 'Rotterdam', visited: false },
    { id: 'utrecht', name: 'Utrecht', visited: false },
    { id: 'lahey', name: 'The Hague', visited: false },
  ],
  at: [
    { id: 'viyana', name: 'Vienna', visited: false },
    { id: 'salzburg', name: 'Salzburg', visited: false },
    { id: 'innsbruck', name: 'Innsbruck', visited: false },
    { id: 'graz', name: 'Graz', visited: false },
  ],
  ch: [
    { id: 'zurih', name: 'Zurich', visited: false },
    { id: 'cenevre', name: 'Geneva', visited: false },
    { id: 'luzern', name: 'Lucerne', visited: false },
    { id: 'bern', name: 'Bern', visited: false },
  ],
  mx: [
    { id: 'mexico-city', name: 'Mexico City', visited: false },
    { id: 'cancun', name: 'Cancun', visited: false },
    { id: 'guadalajara', name: 'Guadalajara', visited: false },
    { id: 'oaxaca', name: 'Oaxaca', visited: false },
  ],
  ar: [
    { id: 'buenos-aires', name: 'Buenos Aires', visited: false },
    { id: 'cordoba', name: 'Cordoba', visited: false },
    { id: 'mendoza', name: 'Mendoza', visited: false },
    { id: 'ushuaia', name: 'Ushuaia', visited: false },
  ],
  au: [
    { id: 'sidney', name: 'Sydney', visited: false },
    { id: 'melbourne', name: 'Melbourne', visited: false },
    { id: 'brisbane', name: 'Brisbane', visited: false },
    { id: 'perth', name: 'Perth', visited: false },
  ],
  ca: [
    { id: 'toronto', name: 'Toronto', visited: false },
    { id: 'vancouver', name: 'Vancouver', visited: false },
    { id: 'montreal', name: 'Montreal', visited: false },
    { id: 'ottawa', name: 'Ottawa', visited: false },
  ],
  cz: [
    { id: 'prag', name: 'Prague', visited: false },
    { id: 'brno', name: 'Brno', visited: false },
    { id: 'karlovy-vary', name: 'Karlovy Vary', visited: false },
    { id: 'cesky-krumlov', name: 'Cesky Krumlov', visited: false },
  ],
}

export const CITY_EXPERIENCES: Record<string, CityExperienceData> = {
  istanbul: {
    places: [
      {
        id: 'exp-ayasofya',
        name: 'Hagia Sophia',
        district: 'Fatih / Sultanahmet',
        category: 'tarihi',
        rating: 4.8,
        note: 'We arrived early in the morning and there was almost no line. Standing under the dome and watching the play of light was unforgettable.',
        lat: 41.0086,
        lng: 28.9802,
        photos: [0, 1, 2],
      },
      {
        id: 'exp-galata',
        name: 'Galata Tower',
        district: 'Beyoglu / Bereketzade',
        category: 'tarihi',
        rating: 4.6,
        note: 'We went up around sunset. The Golden Horn and the Bosphorus in one frame; the observation deck is crowded but the view is worth it.',
        lat: 41.0256,
        lng: 28.9741,
        photos: [3, 4],
      },
      {
        id: 'exp-kapalicarsi',
        name: 'Grand Bazaar',
        district: 'Fatih / Beyazit',
        category: 'alisveris',
        rating: 4.5,
        note: 'We bought a copper cezve and a small hand-woven rug. You need to set aside some time for bargaining.',
        lat: 41.0108,
        lng: 28.968,
        photos: [5, 6],
      },
      {
        id: 'exp-karakoy-firin',
        name: 'Karakoy Bakery & Coffee',
        district: 'Beyoglu / Karakoy',
        category: 'yemek',
        rating: 4.7,
        note: 'A break with a butter croissant and filter coffee. Before 09:30 is ideal to avoid the morning crowd.',
        lat: 41.0236,
        lng: 28.9745,
        photos: [7],
      },
    ],
    routes: [
      {
        id: 'route-sultanahmet',
        title: 'Sultanahmet Morning Walk',
        date: 'Dec 12, 2026',
        distanceKm: 3.1,
        startTime: '09:10',
        endTime: '11:05',
        stops: ['exp-ayasofya', 'exp-kapalicarsi', 'exp-karakoy-firin'],
        path: [
          { lat: 41.0086, lng: 28.9802 },
          { lat: 41.0101, lng: 28.9748 },
          { lat: 41.0108, lng: 28.968 },
          { lat: 41.017, lng: 28.9705 },
          { lat: 41.0236, lng: 28.9745 },
        ],
      },
      {
        id: 'route-galata-aksam',
        title: 'Galata & Karakoy Evening',
        date: 'Dec 12, 2026',
        distanceKm: 2.4,
        startTime: '17:40',
        endTime: '20:15',
        stops: ['exp-kapalicarsi', 'exp-galata', 'exp-karakoy-firin'],
        path: [
          { lat: 41.0108, lng: 28.968 },
          { lat: 41.0182, lng: 28.9712 },
          { lat: 41.0256, lng: 28.9741 },
          { lat: 41.0247, lng: 28.9738 },
          { lat: 41.0236, lng: 28.9745 },
        ],
      },
      {
        id: 'route-tarihi-yarimada',
        title: 'Historic Peninsula Tour',
        date: 'Dec 13, 2026',
        distanceKm: 4.6,
        startTime: '10:00',
        endTime: '13:20',
        stops: ['exp-ayasofya', 'exp-kapalicarsi', 'exp-galata'],
        path: [
          { lat: 41.0086, lng: 28.9802 },
          { lat: 41.0084, lng: 28.9779 },
          { lat: 41.0108, lng: 28.968 },
          { lat: 41.017, lng: 28.9705 },
          { lat: 41.0256, lng: 28.9741 },
        ],
      },
    ],
    photos: [
      { id: 'photo-1', placeName: 'Hagia Sophia', district: 'Fatih / Sultanahmet', date: 'Dec 12, 2026', time: '09:24', tone: 0 },
      { id: 'photo-2', placeName: 'Hagia Sophia', district: 'Fatih / Sultanahmet', date: 'Dec 12, 2026', time: '09:41', tone: 1 },
      { id: 'photo-3', placeName: 'Grand Bazaar', district: 'Fatih / Beyazit', date: 'Dec 12, 2026', time: '10:35', tone: 2 },
      { id: 'photo-4', placeName: 'Grand Bazaar', district: 'Fatih / Beyazit', date: 'Dec 12, 2026', time: '10:58', tone: 3 },
      { id: 'photo-5', placeName: 'Karakoy Bakery & Coffee', district: 'Beyoglu / Karakoy', date: 'Dec 12, 2026', time: '11:22', tone: 4 },
      { id: 'photo-6', placeName: 'Galata Tower', district: 'Beyoglu / Bereketzade', date: 'Dec 12, 2026', time: '17:48', tone: 5 },
      { id: 'photo-7', placeName: 'Galata Tower', district: 'Beyoglu / Bereketzade', date: 'Dec 12, 2026', time: '18:05', tone: 6 },
      { id: 'photo-8', placeName: 'Karakoy', district: 'Beyoglu / Karakoy', date: 'Dec 12, 2026', time: '18:26', tone: 7 },
    ],
  },
  canakkale: {
    places: [
      {
        id: 'exp-truva',
        name: 'Ancient City of Troy',
        district: 'Center / Tevfikiye',
        category: 'tarihi',
        rating: 4.9,
        note: 'A city built layer upon layer. The stories the guide told beside the Trojan Horse replica made the day completely different.',
        lat: 39.9572,
        lng: 26.2389,
        photos: [0, 1, 2],
      },
      {
        id: 'exp-abide',
        name: "Canakkale Martyrs' Memorial",
        district: 'Eceabat / Seddulbahir',
        category: 'tarihi',
        rating: 4.8,
        note: 'The wind and silence of the strait are deeply moving. Going close to sunset makes the view even better.',
        lat: 40.0477,
        lng: 26.2186,
        photos: [3, 4],
      },
      {
        id: 'exp-assos',
        name: 'Ancient City of Assos',
        district: 'Ayvacik / Behramkale',
        category: 'tarihi',
        rating: 4.7,
        note: 'Watching the harbor below from the temple columns is wonderful. Do not leave without a coffee break in the narrow streets.',
        lat: 39.4899,
        lng: 26.3365,
        photos: [5, 6],
      },
      {
        id: 'exp-aynali-carsi',
        name: 'Mirror Bazaar',
        district: 'Center / Cevatpasa',
        category: 'alisveris',
        rating: 4.3,
        note: 'The most colorful stop for ceramics and souvenirs. You can find handmade pieces in the small workshops.',
        lat: 40.1467,
        lng: 26.4065,
        photos: [7],
      },
      {
        id: 'exp-ezine-peynir',
        name: 'Ezine Cheese Stop',
        district: 'Ezine / Center',
        category: 'yemek',
        rating: 4.5,
        note: 'We bought fresh Ezine cheese and olives along the way. The breakfast plate is the best break in the region.',
        lat: 39.7856,
        lng: 26.3406,
        photos: [2, 5],
      },
    ],
    routes: [
      {
        id: 'route-truva-abide',
        title: 'Troy & Memorial Route',
        date: 'Dec 14, 2026',
        distanceKm: 28.4,
        startTime: '09:20',
        endTime: '13:40',
        stops: ['exp-truva', 'exp-abide'],
        path: [
          { lat: 39.9572, lng: 26.2389 },
          { lat: 39.994, lng: 26.226 },
          { lat: 40.021, lng: 26.222 },
          { lat: 40.0477, lng: 26.2186 },
        ],
      },
      {
        id: 'route-canakkale-merkez',
        title: 'Canakkale Center Food Route',
        date: 'Dec 15, 2026',
        distanceKm: 3.2,
        startTime: '10:30',
        endTime: '12:15',
        stops: ['exp-aynali-carsi', 'exp-ezine-peynir'],
        path: [
          { lat: 40.1467, lng: 26.4065 },
          { lat: 40.101, lng: 26.382 },
          { lat: 39.7856, lng: 26.3406 },
        ],
      },
    ],
    photos: [
      { id: 'photo-c1', placeName: 'Ancient City of Troy', district: 'Center / Tevfikiye', date: 'Dec 14, 2026', time: '09:46', tone: 2 },
      { id: 'photo-c2', placeName: 'Ancient City of Troy', district: 'Center / Tevfikiye', date: 'Dec 14, 2026', time: '10:12', tone: 3 },
      { id: 'photo-c3', placeName: 'Ancient City of Troy', district: 'Center / Tevfikiye', date: 'Dec 14, 2026', time: '10:38', tone: 0 },
      { id: 'photo-c4', placeName: "Canakkale Martyrs' Memorial", district: 'Eceabat / Seddulbahir', date: 'Dec 14, 2026', time: '12:05', tone: 1 },
      { id: 'photo-c5', placeName: "Canakkale Martyrs' Memorial", district: 'Eceabat / Seddulbahir', date: 'Dec 14, 2026', time: '12:31', tone: 4 },
      { id: 'photo-c6', placeName: 'Ancient City of Assos', district: 'Ayvacik / Behramkale', date: 'Dec 15, 2026', time: '15:18', tone: 5 },
      { id: 'photo-c7', placeName: 'Ancient City of Assos', district: 'Ayvacik / Behramkale', date: 'Dec 15, 2026', time: '15:42', tone: 6 },
      { id: 'photo-c8', placeName: 'Mirror Bazaar', district: 'Center / Cevatpasa', date: 'Dec 15, 2026', time: '11:04', tone: 7 },
    ],
  },
}

export function getCountry(countryId: string): ExperienceCountry | undefined {
  return EXPERIENCE_COUNTRIES.find((country) => country.id === countryId)
}

export function getCities(countryId: string): ExperienceCity[] {
  return EXPERIENCE_CITIES[countryId] ?? []
}

export function getCityExperiences(cityId: string): CityExperienceData | null {
  return CITY_EXPERIENCES[cityId] ?? null
}
