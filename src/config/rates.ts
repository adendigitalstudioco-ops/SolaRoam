export const SOL_RATES = {
  TRY: 4800,
  USD: 140,
  EUR: 130,
} as const

export type FiatCurrency = keyof typeof SOL_RATES

export const SUPPORTED_CURRENCIES: FiatCurrency[] = ['TRY', 'USD', 'EUR']

export const FIAT_SYMBOLS: Record<FiatCurrency, string> = {
  TRY: '₺',
  USD: '$',
  EUR: '€',
}

export const RATES = {
  TRY: 1,
  USD: SOL_RATES.USD / SOL_RATES.TRY,
  EUR: SOL_RATES.EUR / SOL_RATES.TRY,
  SOL: 1 / SOL_RATES.TRY,
  BTC: 0.00000026,
  ETH: 0.0000069,
} as const

export type CurrencyCode = keyof typeof RATES

export function tryToFiat(amountTRY: number, currency: FiatCurrency): number {
  if (currency === 'TRY') return amountTRY
  return (amountTRY * SOL_RATES[currency]) / SOL_RATES.TRY
}

export function tryToSol(amountTRY: number): number {
  return amountTRY / SOL_RATES.TRY
}
