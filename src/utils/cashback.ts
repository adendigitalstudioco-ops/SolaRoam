import { CASHBACK_CONFIG } from '../config/cashback'

export type CashbackBreakdown = {
  baseRate: number
  kmBonus: number
  placeBonus: number
  cardBonus: number
  boost: number
  rate: number
}

export function cashbackBreakdown(
  totalKm: number,
  placesVisited: number,
  cardsCount: number,
  boost = 0,
): CashbackBreakdown {
  const baseRate = CASHBACK_CONFIG.baseRate
  const kmBonus = Math.max(0, totalKm) * CASHBACK_CONFIG.perKmBonus
  const placeBonus = Math.max(0, placesVisited) * CASHBACK_CONFIG.perPlaceBonus
  const cardBonus = Math.max(0, cardsCount) * CASHBACK_CONFIG.perCardBonus
  const rate = Math.min(baseRate + kmBonus + placeBonus + cardBonus + boost, CASHBACK_CONFIG.maxRate)
  return { baseRate, kmBonus, placeBonus, cardBonus, boost, rate }
}

export function calcCashbackRate(
  totalKm: number,
  placesVisited: number,
  cardsCount: number,
  boost = 0,
): number {
  return cashbackBreakdown(totalKm, placesVisited, cardsCount, boost).rate
}

export function formatRate(rate: number): string {
  const pct = rate * 100
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(pct)
}
