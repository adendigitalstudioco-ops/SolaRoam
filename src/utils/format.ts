import {
  RATES,
  tryToFiat,
  type CurrencyCode,
  type FiatCurrency,
} from '../config/rates'

const FIAT_LOCALES: Record<FiatCurrency, string> = {
  TRY: 'en-US',
  USD: 'en-US',
  EUR: 'en-IE',
}

export function formatFiatFromTRY(amountTRY: number, currency: FiatCurrency): string {
  return new Intl.NumberFormat(FIAT_LOCALES[currency], {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(tryToFiat(amountTRY, currency))
}

export function formatSolBalance(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatTRY(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

const CRYPTO_DECIMALS: Record<string, number> = {
  SOL: 4,
  BTC: 8,
  ETH: 6,
}

export function convertCurrency(amountTRY: number, currency: CurrencyCode): number {
  return amountTRY * RATES[currency]
}

export function formatCurrency(amountTRY: number, currency: CurrencyCode): string {
  if (currency === 'TRY') return formatTRY(amountTRY)

  const converted = convertCurrency(amountTRY, currency)
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: CRYPTO_DECIMALS[currency] ?? 4,
  }).format(converted)
}

export function formatSOL(amount: number): string {
  return `${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(amount)} SOL`
}

export function formatKm(km: number): string {
  return `${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(km)} km`
}

export function formatPercent(ratio: number): string {
  return `${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(ratio * 100)}%`
}
