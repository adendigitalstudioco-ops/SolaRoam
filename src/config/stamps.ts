import type { IconName } from '../components/Icon'

export type StampRarity = 'common' | 'rare' | 'epic'

export type StampMetric =
  | 'payments'
  | 'cafePayments'
  | 'travelSpendTRY'
  | 'totalSpendTRY'
  | 'maxPaymentTRY'

export type SpendCategory = 'cafe' | 'travel' | 'shopping' | 'other'

export type SpendStats = {
  payments: number
  cafePayments: number
  travelSpendTRY: number
  totalSpendTRY: number
  maxPaymentTRY: number
}

export type StampAward = {
  stampId: string
  awardedAt: string
  placeName: string
  signature: string
}

export type StampDefinition = {
  id: string
  name: string
  description: string
  rarity: StampRarity
  metric: StampMetric
  target: number
  icon: IconName
}

export const RARITY_META: Record<
  StampRarity,
  {
    label: string
    c1: string
    c2: string
    glow: string
    face1: string
    face2: string
    ink: string
  }
> = {
  common: {
    label: 'Common',
    c1: '#cbd3dd',
    c2: '#8993a3',
    glow: 'rgba(148, 163, 184, 0.55)',
    face1: '#f8fafc',
    face2: '#cbd5e1',
    ink: '#475569',
  },
  rare: {
    label: 'Rare',
    c1: '#60a5fa',
    c2: '#8b5cf6',
    glow: 'rgba(99, 102, 241, 0.58)',
    face1: '#eef2ff',
    face2: '#c7d2fe',
    ink: '#4338ca',
  },
  epic: {
    label: 'Epic',
    c1: '#f6c453',
    c2: '#f472b6',
    glow: 'rgba(244, 114, 182, 0.52)',
    face1: '#fff7ed',
    face2: '#fbcfe8',
    ink: '#be185d',
  },
}

export const STAMP_DEFINITIONS: StampDefinition[] = [
  {
    id: 'ilk-odeme',
    name: 'First Payment',
    description: 'First payment',
    rarity: 'common',
    metric: 'payments',
    target: 1,
    icon: 'sparkles',
  },
  {
    id: 'kafe-kasifi',
    name: 'Cafe Explorer',
    description: '5 cafe purchases',
    rarity: 'rare',
    metric: 'cafePayments',
    target: 5,
    icon: 'utensils',
  },
  {
    id: 'seyyah',
    name: 'Wanderer',
    description: 'Travel spend',
    rarity: 'epic',
    metric: 'travelSpendTRY',
    target: 1000,
    icon: 'navigation',
  },
  {
    id: 'solana-yolcusu',
    name: 'Solana Traveler',
    description: '3 Solana payments',
    rarity: 'rare',
    metric: 'payments',
    target: 3,
    icon: 'wallet',
  },
  {
    id: 'buyuk-damga',
    name: 'Big Stamp',
    description: '500 ₺ in one payment',
    rarity: 'rare',
    metric: 'maxPaymentTRY',
    target: 500,
    icon: 'ticket',
  },
  {
    id: 'altin-damga',
    name: 'Golden Stamp',
    description: '2,000 ₺ total spend',
    rarity: 'epic',
    metric: 'totalSpendTRY',
    target: 2000,
    icon: 'star',
  },
]

export function getStampDefinition(id: string): StampDefinition | undefined {
  return STAMP_DEFINITIONS.find((stamp) => stamp.id === id)
}

export function isStampUnlocked(stamp: StampDefinition, stats: SpendStats): boolean {
  return stats[stamp.metric] >= stamp.target
}

const numberFormat = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export function stampProgress(stamp: StampDefinition, stats: SpendStats) {
  const raw = stats[stamp.metric]
  const ratio = stamp.target <= 0 ? 1 : Math.min(1, Math.max(0, raw / stamp.target))
  const isMoney = stamp.metric.endsWith('TRY')
  const label = isMoney
    ? `${numberFormat.format(Math.min(raw, stamp.target))}/${numberFormat.format(stamp.target)} ₺`
    : `${Math.min(Math.floor(raw), stamp.target)}/${stamp.target} spend`
  return { ratio, label, raw }
}

export function resolveSpendCategory(merchant: string): SpendCategory {
  const normalized = merchant.toLocaleLowerCase('tr-TR')
  if (
    ['kahve', 'kafe', 'cafe', 'fırın', 'firin', 'lokanta', 'meyhane', 'restoran'].some((key) =>
      normalized.includes(key),
    )
  ) {
    return 'cafe'
  }
  if (
    ['kule', 'saray', 'müze', 'muze', 'sarnıç', 'sarnic', 'bilet', 'tekne', 'tur', 'giriş'].some(
      (key) => normalized.includes(key),
    )
  ) {
    return 'travel'
  }
  if (['butik', 'tasarım', 'tasarim', 'mağaza', 'magaza', 'çarşı', 'carsi'].some((key) => normalized.includes(key))) {
    return 'shopping'
  }
  return 'other'
}
