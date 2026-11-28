import { create } from 'zustand'
import type { IconName } from '../components/Icon'
import type { LanguageStage } from '../config/languages'
import type { CurrencyCode } from '../config/rates'
import { STAKING_CONFIG } from '../config/staking'
import type { SpendCategory, SpendStats, StampAward } from '../config/stamps'
import { isStampUnlocked, resolveSpendCategory, STAMP_DEFINITIONS } from '../config/stamps'
import type { City } from '../data/cities'
import type { ExploreFilters } from '../data/explore'
import { DEFAULT_EXPLORE_FILTERS } from '../data/explore'
import type { PlanItem, Reservation } from '../mock/plans'
import { PLAN_ITEMS, RESERVATIONS } from '../mock/plans'
import type { Post, PostComment } from '../mock/posts'
import { POSTS } from '../mock/posts'
import { DEMO_SPEND_STATS, DEMO_STAMP_AWARDS } from '../mock/stamps'
import type { Badge, BannerType, User } from '../types'

type BannerState = {
  message: string
  type: BannerType
} | null

export type GeoPoint = {
  lat: number
  lng: number
}

export type DraftPlace = {
  name: string
  location: string
}

export type SavedRoute = {
  id: string
  name: string
  points: GeoPoint[]
  distanceKm: number
  durationMin: number
  steps: number
  elevation: number
  startedAt: string
  completedAt: string
}

export type CollectedCard = {
  id: string
  placeId: string
  placeName: string
  city: string
  country: string
  rarity: 'common' | 'rare' | 'legendary'
  rarityLabel: string
  serial: number
  total: number
  collectedAt: string
  lat: number
  lng: number
  routePoints: GeoPoint[]
  photoSeed: string
}

export type VisitedPlace = {
  id: string
  name: string
  lat: number
  lng: number
  visitedAt: string
}

export type PaymentMethod = 'qr' | 'nfc' | 'transfer'

export type PaymentStatus = 'confirmed' | 'pending' | 'failed'

export type WalletTransaction = {
  id: string
  type: 'payment' | 'cashback' | 'sent' | 'received'
  title: string
  amountSol?: number
  amountTRY?: number
  createdAt: string
  signature: string
  method?: PaymentMethod
  status?: PaymentStatus
  feeSol?: number
  merchant?: string
  icon?: IconName
  category?: SpendCategory
}

export type LanguageLevel = 'A1' | 'A2' | 'B1'

export type ExperienceEdit = {
  note?: string
  rating?: number
}

export type StakeStatus = 'active' | 'success' | 'failed'

export type StakeBreakdown = {
  loss: number
  fee: number
  donation: number
  refund: number
}

export type Stake = {
  id: string
  goalId: string
  goalTitle: string
  amount: number
  durationDays: number
  charityId: string
  createdAt: string
  deadline: string
  status: StakeStatus
  txSignature: string
  donationTxSignature?: string
  breakdown?: StakeBreakdown
}

const roundSol = (value: number) => Math.round(value * 10000) / 10000

export function computeStakeBreakdown(amount: number): StakeBreakdown {
  const loss = (amount * STAKING_CONFIG.failLossPercent) / 100
  const fee = (loss * STAKING_CONFIG.platformFeePercent) / 100
  return { loss, fee, donation: loss - fee, refund: amount - loss }
}

const daysAgo = (days: number) => new Date(Date.now() - days * 86400000).toISOString()
const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3600000).toISOString()

const DEMO_CARDS: CollectedCard[] = [
  {
    id: 'card-demo-topkapi',
    placeId: 'topkapi',
    placeName: 'Topkapi Palace',
    city: 'Istanbul',
    country: 'Turkey',
    rarity: 'legendary',
    rarityLabel: 'Legendary',
    serial: 218,
    total: 1000,
    collectedAt: daysAgo(12),
    lat: 41.0115,
    lng: 28.9833,
    routePoints: [
      { lat: 41.0086, lng: 28.9802 },
      { lat: 41.0098, lng: 28.9813 },
      { lat: 41.0115, lng: 28.9833 },
    ],
    photoSeed: 'topkapi',
  },
  {
    id: 'card-demo-kizkulesi',
    placeId: 'kizkulesi',
    placeName: "Maiden's Tower",
    city: 'Istanbul',
    country: 'Turkey',
    rarity: 'rare',
    rarityLabel: 'Rare',
    serial: 542,
    total: 1000,
    collectedAt: daysAgo(7),
    lat: 41.0211,
    lng: 29.0041,
    routePoints: [
      { lat: 40.9909, lng: 29.0257 },
      { lat: 41.005, lng: 29.0155 },
      { lat: 41.0211, lng: 29.0041 },
    ],
    photoSeed: 'kizkulesi',
  },
  {
    id: 'card-demo-dolmabahce',
    placeId: 'dolmabahce',
    placeName: 'Dolmabahce Palace',
    city: 'Istanbul',
    country: 'Turkey',
    rarity: 'common',
    rarityLabel: 'Common',
    serial: 731,
    total: 1000,
    collectedAt: daysAgo(2),
    lat: 41.0392,
    lng: 29.0,
    routePoints: [
      { lat: 41.0256, lng: 28.9741 },
      { lat: 41.0321, lng: 28.987 },
      { lat: 41.0392, lng: 29.0 },
    ],
    photoSeed: 'dolmabahce',
  },
]

const DEMO_VISITED: VisitedPlace[] = [
  { id: 'topkapi', name: 'Topkapi Palace', lat: 41.0115, lng: 28.9833, visitedAt: daysAgo(12) },
  { id: 'kizkulesi', name: "Maiden's Tower", lat: 41.0211, lng: 29.0041, visitedAt: daysAgo(7) },
  { id: 'dolmabahce', name: 'Dolmabahce Palace', lat: 41.0392, lng: 29.0, visitedAt: daysAgo(2) },
]

const DEMO_TRANSACTIONS: WalletTransaction[] = [
  {
    id: 'tx-demo-1',
    type: 'payment',
    title: 'Karakoy Bakery Cafe',
    merchant: 'Karakoy Bakery Cafe',
    amountSol: 0.0365,
    amountTRY: 215,
    createdAt: hoursAgo(4.8),
    signature: '4Gh7kLm2Np9Qr3St5Uv8Wx...p2Q',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'utensils',
    category: 'cafe',
  },
  {
    id: 'tx-demo-2',
    type: 'cashback',
    title: 'Cashback · Karakoy Bakery Cafe',
    merchant: 'Karakoy Bakery Cafe',
    amountTRY: 5.6,
    createdAt: hoursAgo(4.8),
    signature: '4Gh7kLm2Np9Qr3St5Uv8Wx...p2Q',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'utensils',
    category: 'cafe',
  },
  {
    id: 'tx-demo-3',
    type: 'payment',
    title: 'Bosphorus Coffee',
    merchant: 'Bosphorus Coffee',
    amountSol: 0.0128,
    amountTRY: 75,
    createdAt: hoursAgo(1.2),
    signature: '7Xm2nB5vC8zL1kP4rT6s...v4T',
    method: 'nfc',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'utensils',
    category: 'cafe',
  },
  {
    id: 'tx-demo-4',
    type: 'cashback',
    title: 'Cashback · Bosphorus Coffee',
    merchant: 'Bosphorus Coffee',
    amountTRY: 2.1,
    createdAt: hoursAgo(1.2),
    signature: '7Xm2nB5vC8zL1kP4rT6s...v4T',
    method: 'nfc',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'utensils',
    category: 'cafe',
  },
  {
    id: 'tx-demo-5',
    type: 'payment',
    title: 'Galata Tower',
    merchant: 'Galata Tower',
    amountSol: 0.0595,
    amountTRY: 350,
    createdAt: hoursAgo(27),
    signature: '9Fh3qW7eR2tY6uI8oP1a...q3L',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'landmark',
    category: 'travel',
  },
  {
    id: 'tx-demo-6',
    type: 'cashback',
    title: 'Cashback · Galata Tower',
    merchant: 'Galata Tower',
    amountTRY: 3.9,
    createdAt: hoursAgo(27),
    signature: '9Fh3qW7eR2tY6uI8oP1a...q3L',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'landmark',
    category: 'travel',
  },
  {
    id: 'tx-demo-7',
    type: 'payment',
    title: 'Spice Bazaar',
    merchant: 'Spice Bazaar',
    amountSol: 0.024,
    amountTRY: 140,
    createdAt: daysAgo(1.3),
    signature: '2Nd5sD9fG3hJ7kL1mN4b...k8R',
    method: 'nfc',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'shopping-bag',
    category: 'shopping',
  },
  {
    id: 'tx-demo-8',
    type: 'cashback',
    title: 'Cashback · Spice Bazaar',
    merchant: 'Spice Bazaar',
    amountTRY: 2.8,
    createdAt: daysAgo(1.3),
    signature: '2Nd5sD9fG3hJ7kL1mN4b...k8R',
    method: 'nfc',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'shopping-bag',
    category: 'shopping',
  },
  {
    id: 'tx-demo-9',
    type: 'payment',
    title: 'Kadikoy Boutique',
    merchant: 'Kadikoy Boutique',
    amountSol: 0.045,
    amountTRY: 265,
    createdAt: daysAgo(2.2),
    signature: '3Pq8vB2nM6cX1zA5sD9f...t9A',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'shopping-bag',
    category: 'shopping',
  },
  {
    id: 'tx-demo-10',
    type: 'cashback',
    title: 'Cashback · Kadikoy Boutique',
    merchant: 'Kadikoy Boutique',
    amountTRY: 4.1,
    createdAt: daysAgo(2.2),
    signature: '3Pq8vB2nM6cX1zA5sD9f...t9A',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'shopping-bag',
    category: 'shopping',
  },
  {
    id: 'tx-demo-11',
    type: 'payment',
    title: 'Sultanahmet Meatball House',
    merchant: 'Sultanahmet Meatball House',
    amountSol: 0.018,
    amountTRY: 105,
    createdAt: daysAgo(3.4),
    signature: '5Rs1tY4uI8oP2aS6dF9g...b2C',
    method: 'transfer',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'utensils',
    category: 'cafe',
  },
  {
    id: 'tx-demo-12',
    type: 'cashback',
    title: 'Cashback · Sultanahmet Meatball House',
    merchant: 'Sultanahmet Meatball House',
    amountTRY: 1.9,
    createdAt: daysAgo(3.4),
    signature: '5Rs1tY4uI8oP2aS6dF9g...b2C',
    method: 'transfer',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'utensils',
    category: 'cafe',
  },
  {
    id: 'tx-demo-13',
    type: 'payment',
    title: 'Istanbul Bookstore',
    merchant: 'Istanbul Bookstore',
    amountSol: 0.01,
    amountTRY: 60,
    createdAt: daysAgo(4.1),
    signature: '6Tu4vC8xZ2lB5nM9qR3s...c8D',
    method: 'nfc',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'bookmark',
    category: 'shopping',
  },
  {
    id: 'tx-demo-14',
    type: 'cashback',
    title: 'Cashback · Istanbul Bookstore',
    merchant: 'Istanbul Bookstore',
    amountTRY: 1.2,
    createdAt: daysAgo(4.1),
    signature: '6Tu4vC8xZ2lB5nM9qR3s...c8D',
    method: 'nfc',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'bookmark',
    category: 'shopping',
  },
  {
    id: 'tx-demo-15',
    type: 'payment',
    title: 'Cappadocia Balloon Tour',
    merchant: 'Cappadocia Balloon Tour',
    amountSol: 0.125,
    amountTRY: 735,
    createdAt: daysAgo(5.2),
    signature: '8Vw7xZ1aB4cD6eF9gH2j...d4E',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'ticket',
    category: 'travel',
  },
  {
    id: 'tx-demo-16',
    type: 'cashback',
    title: 'Cashback · Cappadocia Balloon Tour',
    merchant: 'Cappadocia Balloon Tour',
    amountTRY: 8.4,
    createdAt: daysAgo(5.2),
    signature: '8Vw7xZ1aB4cD6eF9gH2j...d4E',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'ticket',
    category: 'travel',
  },
  {
    id: 'tx-demo-17',
    type: 'payment',
    title: "Anatolia People's Market",
    merchant: "Anatolia People's Market",
    amountSol: 0.028,
    amountTRY: 165,
    createdAt: daysAgo(6.3),
    signature: '9Xy2zA5bC8dE1fG4hJ7k...e7F',
    method: 'nfc',
    status: 'pending',
    feeSol: 0.000005,
    icon: 'shopping-bag',
    category: 'shopping',
  },
  {
    id: 'tx-demo-18',
    type: 'payment',
    title: 'Moda Coast Cafe',
    merchant: 'Moda Coast Cafe',
    amountSol: 0.006,
    amountTRY: 35,
    createdAt: daysAgo(8.4),
    signature: '1Za5bC8dE2fG6hJ9kL3m...f9G',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'utensils',
    category: 'cafe',
  },
  {
    id: 'tx-demo-19',
    type: 'cashback',
    title: 'Cashback · Moda Coast Cafe',
    merchant: 'Moda Coast Cafe',
    amountTRY: 0.7,
    createdAt: daysAgo(8.4),
    signature: '1Za5bC8dE2fG6hJ9kL3m...f9G',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'utensils',
    category: 'cafe',
  },
  {
    id: 'tx-demo-20',
    type: 'payment',
    title: 'Grand Bazaar Carpets',
    merchant: 'Grand Bazaar Carpets',
    amountSol: 0.21,
    amountTRY: 1250,
    createdAt: daysAgo(9.5),
    signature: '2Ab8cD1eF5gH9jK3lM6n...g3H',
    method: 'transfer',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'shopping-bag',
    category: 'shopping',
  },
  {
    id: 'tx-demo-21',
    type: 'cashback',
    title: 'Cashback · Grand Bazaar Carpets',
    merchant: 'Grand Bazaar Carpets',
    amountTRY: 16,
    createdAt: daysAgo(9.5),
    signature: '2Ab8cD1eF5gH9jK3lM6n...g3H',
    method: 'transfer',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'shopping-bag',
    category: 'shopping',
  },
  {
    id: 'tx-demo-22',
    type: 'sent',
    title: 'Sent · Mehmet Y.',
    merchant: 'Mehmet Y.',
    amountSol: 0.1,
    amountTRY: 480,
    createdAt: daysAgo(11.2),
    signature: '3Bc1dE4fG8hJ2kL5mN9p...h6I',
    method: 'transfer',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'arrow-up',
    category: 'other',
  },
  {
    id: 'tx-demo-23',
    type: 'received',
    title: 'Received · Ayse K.',
    merchant: 'Ayse K.',
    amountSol: 0.05,
    amountTRY: 240,
    createdAt: daysAgo(12.4),
    signature: '4Cd4eF7gH1jK5lM8nP2q...i2J',
    method: 'transfer',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'arrow-down',
    category: 'other',
  },
  {
    id: 'tx-demo-24',
    type: 'payment',
    title: 'Galata Restaurant',
    merchant: 'Galata Restaurant',
    amountSol: 0.078,
    amountTRY: 460,
    createdAt: daysAgo(14.1),
    signature: '5De7fG1hJ4kL8mN2pQ6r...j8K',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'utensils',
    category: 'cafe',
  },
  {
    id: 'tx-demo-25',
    type: 'cashback',
    title: 'Cashback · Galata Restaurant',
    merchant: 'Galata Restaurant',
    amountTRY: 3.9,
    createdAt: daysAgo(14.1),
    signature: '5De7fG1hJ4kL8mN2pQ6r...j8K',
    method: 'qr',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'utensils',
    category: 'cafe',
  },
  {
    id: 'tx-demo-26',
    type: 'payment',
    title: 'Istanbul Archaeology Museum',
    merchant: 'Istanbul Archaeology Museum',
    amountSol: 0.05,
    amountTRY: 300,
    createdAt: daysAgo(16.3),
    signature: '6Ef2gH5jK9lM3nP7qR1s...k4L',
    method: 'nfc',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'landmark',
    category: 'travel',
  },
  {
    id: 'tx-demo-27',
    type: 'cashback',
    title: 'Cashback · Istanbul Archaeology Museum',
    merchant: 'Istanbul Archaeology Museum',
    amountTRY: 3,
    createdAt: daysAgo(16.3),
    signature: '6Ef2gH5jK9lM3nP7qR1s...k4L',
    method: 'nfc',
    status: 'confirmed',
    feeSol: 0.000005,
    icon: 'landmark',
    category: 'travel',
  },
]

const MOCK_STAKES: Stake[] = [
  {
    id: 'stake-gecmis-1',
    goalId: 'level-b1',
    goalTitle: 'Reach B1 level',
    amount: 5,
    durationDays: 30,
    charityId: 'egitim',
    createdAt: daysAgo(40),
    deadline: daysAgo(10),
    status: 'success',
    txSignature: '5Kd...x8P',
  },
  {
    id: 'stake-gecmis-2',
    goalId: 'roadmap-restoran-ulasim',
    goalTitle: "Finish the 'Restaurant' and 'Transport' nodes in the Roadmap",
    amount: 5,
    durationDays: 14,
    charityId: 'hayvan',
    createdAt: daysAgo(20),
    deadline: daysAgo(6),
    status: 'failed',
    txSignature: '5Kd...x8P',
    donationTxSignature: '9Fh...q3L',
    breakdown: computeStakeBreakdown(5),
  },
]

const LANGUAGE_FAVORITES_KEY = 'gezgin.languageFavorites'

function readLanguageFavorites(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(LANGUAGE_FAVORITES_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string')
  } catch {
    return []
  }
}

function writeLanguageFavorites(favorites: string[]) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(LANGUAGE_FAVORITES_KEY, JSON.stringify(favorites))
  } catch {
    return
  }
}

const INITIAL_DATA = {
  user: {
    name: 'Elif',
    walletConnected: false,
    walletAddress: null as string | null,
  },
  selectedCity: null as City | null,
  favorites: [] as string[],
  planIds: [] as string[],
  draftPlace: null as DraftPlace | null,
  exploreFilters: DEFAULT_EXPLORE_FILTERS,
  solBalance: 12.4,
  cashbackBalance: 24.8,
  totalKm: 8.4,
  visitedPlaces: DEMO_VISITED,
  cards: DEMO_CARDS,
  routes: [] as SavedRoute[],
  badges: [] as Badge[],
  spendStats: DEMO_SPEND_STATS,
  stampAwards: DEMO_STAMP_AWARDS,
  pendingStamps: [] as StampAward[],
  onboarded: false,
  skippedSetup: false,
  selectedLanguage: 'İtalyanca',
  languageLevel: null as LanguageLevel | null,
  languageSetupComplete: false,
  languageStage: null as LanguageStage | null,
  languageXp: 0,
  completedNodes: [] as string[],
  completedLessons: [] as string[],
  languageFavorites: readLanguageFavorites(),
  currency: 'TRY' as CurrencyCode,
  hideBalanceByDefault: false,
  notifications: true,
  defaultCharity: 'egitim',
  isOffline: false,
  plans: PLAN_ITEMS,
  reservations: RESERVATIONS,
  wishlist: ['galata', 'karakoy-firin'],
  posts: POSTS,
  stakes: MOCK_STAKES,
  transactions: DEMO_TRANSACTIONS,
  experienceEdits: {} as Record<string, ExperienceEdit>,
  demoProgress: [] as string[],
  banner: null as BannerState,
}

type AppState = {
  user: User
  selectedCity: City | null
  favorites: string[]
  planIds: string[]
  draftPlace: DraftPlace | null
  exploreFilters: ExploreFilters
  solBalance: number
  cashbackBalance: number
  totalKm: number
  visitedPlaces: VisitedPlace[]
  cards: CollectedCard[]
  routes: SavedRoute[]
  badges: Badge[]
  spendStats: SpendStats
  stampAwards: StampAward[]
  pendingStamps: StampAward[]
  onboarded: boolean
  skippedSetup: boolean
  selectedLanguage: string
  languageLevel: LanguageLevel | null
  languageSetupComplete: boolean
  languageStage: LanguageStage | null
  languageXp: number
  completedNodes: string[]
  completedLessons: string[]
  languageFavorites: string[]
  currency: CurrencyCode
  hideBalanceByDefault: boolean
  notifications: boolean
  defaultCharity: string
  isOffline: boolean
  plans: PlanItem[]
  reservations: Reservation[]
  wishlist: string[]
  posts: Post[]
  stakes: Stake[]
  transactions: WalletTransaction[]
  experienceEdits: Record<string, ExperienceEdit>
  demoProgress: string[]
  banner: BannerState
  setCity: (city: City) => void
  clearCity: () => void
  toggleFavorite: (id: string) => void
  addPlanId: (id: string) => void
  removePlanId: (id: string) => void
  setDraftPlace: (place: DraftPlace | null) => void
  setExploreFilters: (filters: ExploreFilters) => void
  addPost: (post: Post) => void
  togglePostLike: (id: string) => void
  addPostComment: (id: string, comment: PostComment) => void
  addPlan: (plan: PlanItem) => void
  removePlan: (id: string) => void
  toggleReminder: (id: string) => void
  addReservation: (reservation: Reservation) => void
  toggleWishlist: (placeId: string) => void
  lockStake: (stake: Stake) => void
  resolveStake: (id: string, outcome: 'success' | 'failed') => void
  connectWallet: () => void
  setSolBalance: (balance: number) => void
  setWalletAddress: (address: string) => void
  disconnectWallet: () => void
  setLanguage: (language: string) => void
  setLanguageLevel: (level: LanguageLevel) => void
  completeLanguageSetup: (language: string, stage: LanguageStage) => void
  resetLanguageSetup: () => void
  completeNode: (nodeId: string) => void
  completeLesson: (lessonKey: string) => void
  toggleLanguageFavorite: (key: string) => void
  addLanguageXp: (amount: number) => void
  addBadge: (badge: Badge) => void
  setCurrency: (currency: CurrencyCode) => void
  setHideBalanceByDefault: (hidden: boolean) => void
  setNotifications: (enabled: boolean) => void
  setDefaultCharity: (id: string) => void
  setOffline: (offline: boolean) => void
  completeOnboarding: () => void
  resetOnboarding: () => void
  setSkippedSetup: (skipped: boolean) => void
  addCard: (card: CollectedCard) => void
  addRoute: (route: SavedRoute) => void
  markPlaceVisited: (place: { id: string; name: string; lat: number; lng: number }) => void
  updateExperience: (placeId: string, patch: ExperienceEdit) => void
  applyPayment: (payment: {
    merchant: string
    amountSol: number
    amountTRY: number
    cashbackTRY: number
    signature: string
    category?: SpendCategory
  }) => void
  dismissStampAward: () => void
  showBanner: (message: string, type?: BannerType) => void
  hideBanner: () => void
  markDemoStep: (id: string) => void
  resetDemo: () => void
}

export const useAppStore = create<AppState>((set) => ({
  ...INITIAL_DATA,
  setCity: (city) => set({ selectedCity: city }),
  clearCity: () => set({ selectedCity: null }),
  toggleFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.includes(id)
        ? state.favorites.filter((item) => item !== id)
        : [...state.favorites, id],
    })),
  addPlanId: (id) =>
    set((state) =>
      state.planIds.includes(id) ? {} : { planIds: [...state.planIds, id] },
    ),
  removePlanId: (id) =>
    set((state) => ({ planIds: state.planIds.filter((item) => item !== id) })),
  setDraftPlace: (draftPlace) => set({ draftPlace }),
  setExploreFilters: (exploreFilters) => set({ exploreFilters }),
  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
  togglePostLike: (id) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === id
          ? { ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) }
          : post,
      ),
    })),
  addPostComment: (id, comment) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === id ? { ...post, comments: [...post.comments, comment] } : post,
      ),
    })),
  addPlan: (plan) => set((state) => ({ plans: [...state.plans, plan] })),
  removePlan: (id) =>
    set((state) => {
      const plan = state.plans.find((item) => item.id === id)
      const plans = state.plans.filter((item) => item.id !== id)
      const placeStillPlanned =
        plan?.placeId !== undefined && plans.some((item) => item.placeId === plan.placeId)
      return {
        plans,
        planIds:
          plan?.placeId !== undefined && !placeStillPlanned
            ? state.planIds.filter((item) => item !== plan.placeId)
            : state.planIds,
      }
    }),
  toggleReminder: (id) =>
    set((state) => ({
      plans: state.plans.map((plan) =>
        plan.id === id ? { ...plan, reminder: !plan.reminder } : plan,
      ),
    })),
  addReservation: (reservation) =>
    set((state) => ({ reservations: [reservation, ...state.reservations] })),
  toggleWishlist: (placeId) =>
    set((state) => ({
      wishlist: state.wishlist.includes(placeId)
        ? state.wishlist.filter((id) => id !== placeId)
        : [...state.wishlist, placeId],
    })),
  lockStake: (stake) =>
    set((state) => ({
      stakes: [stake, ...state.stakes],
      solBalance: roundSol(state.solBalance - stake.amount),
    })),
  resolveStake: (id, outcome) =>
    set((state) => {
      const stake = state.stakes.find((item) => item.id === id)
      if (!stake || stake.status !== 'active') return {}
      if (outcome === 'success') {
        const badge: Badge = {
          id: 'stake-basari',
          name: 'Stake Champion',
          icon: '🏆',
          color: '#d97706',
        }
        return {
          solBalance: roundSol(state.solBalance + stake.amount),
          stakes: state.stakes.map((item) =>
            item.id === id ? { ...item, status: 'success' as const } : item,
          ),
          badges: state.badges.some((item) => item.id === badge.id)
            ? state.badges
            : [...state.badges, badge],
        }
      }
      const breakdown = stake.breakdown ?? computeStakeBreakdown(stake.amount)
      return {
        solBalance: roundSol(state.solBalance + breakdown.refund),
        stakes: state.stakes.map((item) =>
          item.id === id
            ? {
                ...item,
                status: 'failed' as const,
                breakdown,
                donationTxSignature: `9Fh${Math.random().toString(36).slice(2, 8)}...q3L`,
              }
            : item,
        ),
      }
    }),
  connectWallet: () =>
    set((state) => ({
      user: {
        ...state.user,
        walletConnected: true,
        walletAddress: '7xKp...9Qm2',
      },
    })),
  disconnectWallet: () =>
    set((state) => ({
      user: {
        ...state.user,
        walletConnected: false,
        walletAddress: null,
      },
    })),
  setSolBalance: (balance) => set({ solBalance: roundSol(balance) }),
  setWalletAddress: (address) =>
    set((state) => ({
      user: { ...state.user, walletConnected: true, walletAddress: address },
    })),
  setLanguage: (language) => set({ selectedLanguage: language }),
  setLanguageLevel: (level) => set({ languageLevel: level }),
  completeLanguageSetup: (language, stage) =>
    set({
      selectedLanguage: language,
      languageStage: stage,
      languageSetupComplete: true,
    }),
  resetLanguageSetup: () =>
    set({
      languageSetupComplete: false,
      languageStage: null,
    }),
  completeNode: (nodeId) =>
    set((state) =>
      state.completedNodes.includes(nodeId)
        ? { completedNodes: state.completedNodes }
        : { completedNodes: [...state.completedNodes, nodeId] },
    ),
  completeLesson: (lessonKey) =>
    set((state) =>
      state.completedLessons.includes(lessonKey)
        ? {}
        : { completedLessons: [...state.completedLessons, lessonKey] },
    ),
  toggleLanguageFavorite: (key) =>
    set((state) => {
      const languageFavorites = state.languageFavorites.includes(key)
        ? state.languageFavorites.filter((item) => item !== key)
        : [...state.languageFavorites, key]
      writeLanguageFavorites(languageFavorites)
      return { languageFavorites }
    }),
  addLanguageXp: (amount) => set((state) => ({ languageXp: state.languageXp + amount })),
  addBadge: (badge) =>
    set((state) =>
      state.badges.some((item) => item.id === badge.id)
        ? { badges: state.badges }
        : { badges: [...state.badges, badge] },
    ),
  setCurrency: (currency) => set({ currency }),
  setHideBalanceByDefault: (hidden) => set({ hideBalanceByDefault: hidden }),
  setNotifications: (enabled) => set({ notifications: enabled }),
  setDefaultCharity: (id) => set({ defaultCharity: id }),
  setOffline: (offline) => set({ isOffline: offline }),
  completeOnboarding: () => set({ onboarded: true }),
  resetOnboarding: () => set({ onboarded: false }),
  setSkippedSetup: (skipped) => set({ skippedSetup: skipped }),
  addCard: (card) => set((state) => ({ cards: [card, ...state.cards] })),
  addRoute: (route) =>
    set((state) => ({
      routes: [route, ...state.routes],
      totalKm: Math.round((state.totalKm + route.distanceKm) * 10) / 10,
    })),
  markPlaceVisited: (place) =>
    set((state) =>
      state.visitedPlaces.some((item) => item.id === place.id)
        ? { visitedPlaces: state.visitedPlaces }
        : {
            visitedPlaces: [
              ...state.visitedPlaces,
              { ...place, visitedAt: new Date().toISOString() },
            ],
          },
    ),
  updateExperience: (placeId, patch) =>
    set((state) => ({
      experienceEdits: {
        ...state.experienceEdits,
        [placeId]: { ...state.experienceEdits[placeId], ...patch },
      },
    })),
  applyPayment: ({ merchant, amountSol, amountTRY, cashbackTRY, signature, category }) =>
    set((state) => {
      const now = new Date().toISOString()
      const spendCategory = category ?? resolveSpendCategory(merchant)
      const payment: WalletTransaction = {
        id: `tx-pay-${Date.now()}`,
        type: 'payment',
        title: merchant,
        merchant,
        amountSol,
        amountTRY,
        createdAt: now,
        signature,
        method: 'qr',
        status: 'confirmed',
        feeSol: 0.000005,
        icon: 'qr-code',
        category: spendCategory,
      }
      const cashback: WalletTransaction = {
        id: `tx-cb-${Date.now()}`,
        type: 'cashback',
        title: `Cashback · ${merchant}`,
        merchant,
        amountTRY: cashbackTRY,
        createdAt: now,
        signature,
        method: 'qr',
        status: 'confirmed',
        feeSol: 0.000005,
        icon: 'qr-code',
        category: spendCategory,
      }
      const spendStats: SpendStats = {
        payments: state.spendStats.payments + 1,
        cafePayments:
          state.spendStats.cafePayments + (spendCategory === 'cafe' ? 1 : 0),
        travelSpendTRY:
          Math.round(
            (state.spendStats.travelSpendTRY +
              (spendCategory === 'travel' ? amountTRY : 0)) *
              100,
          ) / 100,
        totalSpendTRY: Math.round((state.spendStats.totalSpendTRY + amountTRY) * 100) / 100,
        maxPaymentTRY: Math.max(state.spendStats.maxPaymentTRY, amountTRY),
      }
      const owned = new Set(state.stampAwards.map((award) => award.stampId))
      const newAwards: StampAward[] = STAMP_DEFINITIONS.filter(
        (stamp) => !owned.has(stamp.id) && isStampUnlocked(stamp, spendStats),
      ).map((stamp) => ({
        stampId: stamp.id,
        awardedAt: now,
        placeName: merchant,
        signature,
      }))
      return {
        solBalance: roundSol(Math.max(0, state.solBalance - amountSol)),
        cashbackBalance: Math.round((state.cashbackBalance + cashbackTRY) * 100) / 100,
        transactions: [payment, cashback, ...state.transactions],
        spendStats,
        stampAwards: [...state.stampAwards, ...newAwards],
        pendingStamps: newAwards.length
          ? [...state.pendingStamps, ...newAwards]
          : state.pendingStamps,
      }
    }),
  dismissStampAward: () =>
    set((state) => ({ pendingStamps: state.pendingStamps.slice(1) })),
  showBanner: (message, type = 'info') => set({ banner: { message, type } }),
  hideBanner: () => set({ banner: null }),
  markDemoStep: (id) =>
    set((state) =>
      state.demoProgress.includes(id)
        ? {}
        : { demoProgress: [...state.demoProgress, id] },
    ),
  resetDemo: () => set(() => ({ ...INITIAL_DATA, languageFavorites: readLanguageFavorites() })),
}))
