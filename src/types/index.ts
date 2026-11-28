export type User = {
  name: string
  walletConnected: boolean
  walletAddress: string | null
}

export type WalletAddress = string

export type Place = {
  id: string
  name: string
  district: string
  lat: number
  lng: number
}

export type MemoryCard = {
  id: string
  placeId: string
  title: string
  rarity: 'common' | 'rare' | 'legendary'
  collectedAt: string
}

export type Badge = {
  id: string
  name: string
  icon: string
  color?: string
}

export type BannerType = 'success' | 'error' | 'info'
