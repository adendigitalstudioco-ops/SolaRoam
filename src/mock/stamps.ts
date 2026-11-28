import type { SpendStats, StampAward } from '../config/stamps'

const daysAgo = (days: number) => new Date(Date.now() - days * 86400000).toISOString()

export const DEMO_SPEND_STATS: SpendStats = {
  payments: 3,
  cafePayments: 2,
  travelSpendTRY: 350,
  totalSpendTRY: 640,
  maxPaymentTRY: 350,
}

export const DEMO_STAMP_AWARDS: StampAward[] = [
  {
    stampId: 'ilk-odeme',
    awardedAt: daysAgo(5),
    placeName: 'Bosphorus Coffee',
    signature: '7Xm...v4T',
  },
  {
    stampId: 'solana-yolcusu',
    awardedAt: daysAgo(0.2),
    placeName: 'Karakoy Bakery Coffee',
    signature: '4Gh...p2Q',
  },
]
