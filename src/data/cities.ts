export type City = {
  id: string
  name: string
  region: string
}

export const CITIES: City[] = [
  { id: 'istanbul', name: 'Istanbul', region: 'Marmara' },
  { id: 'canakkale', name: 'Canakkale', region: 'Marmara' },
  { id: 'izmir', name: 'Izmir', region: 'Aegean' },
  { id: 'ankara', name: 'Ankara', region: 'Central Anatolia' },
  { id: 'konya', name: 'Konya', region: 'Central Anatolia' },
  { id: 'antalya', name: 'Antalya', region: 'Mediterranean' },
  { id: 'bursa', name: 'Bursa', region: 'Marmara' },
  { id: 'nevsehir', name: 'Nevsehir', region: 'Cappadocia' },
  { id: 'mugla', name: 'Mugla', region: 'Aegean' },
  { id: 'trabzon', name: 'Trabzon', region: 'Black Sea' },
  { id: 'edirne', name: 'Edirne', region: 'Marmara' },
  { id: 'mardin', name: 'Mardin', region: 'Southeastern Anatolia' },
  { id: 'sanliurfa', name: 'Sanliurfa', region: 'Southeastern Anatolia' },
  { id: 'aydin', name: 'Aydin', region: 'Aegean' },
  { id: 'denizli', name: 'Denizli', region: 'Pamukkale' },
  { id: 'gaziantep', name: 'Gaziantep', region: 'Southeastern Anatolia' },
  { id: 'eskisehir', name: 'Eskisehir', region: 'Central Anatolia' },
  { id: 'safranbolu', name: 'Safranbolu', region: 'Karabuk' },
  { id: 'van', name: 'Van', region: 'Eastern Anatolia' },
  { id: 'bodrum', name: 'Bodrum', region: 'Aegean' },
  { id: 'adana', name: 'Adana', region: 'Mediterranean' },
  { id: 'kayseri', name: 'Kayseri', region: 'Central Anatolia' },
  { id: 'samsun', name: 'Samsun', region: 'Black Sea' },
  { id: 'kars', name: 'Kars', region: 'Eastern Anatolia' },
  { id: 'amasya', name: 'Amasya', region: 'Black Sea' },
]

export function findCity(cityId: string | null | undefined): City | undefined {
  if (!cityId) return undefined
  return CITIES.find((city) => city.id === cityId)
}
