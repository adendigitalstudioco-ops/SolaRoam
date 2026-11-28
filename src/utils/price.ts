import type { FiatCurrency } from '../config/rates'
import { tryToFiat, tryToSol } from '../config/rates'
import { useAppStore } from '../store/useAppStore'

const SYMBOLS: Record<FiatCurrency, string> = {
  TRY: '₺',
  USD: '$',
  EUR: '€',
}

export type FormattedPrice = {
  tryAmount: number
  currency: FiatCurrency
  fiatValue: number
  solValue: number
  fiat: string
  sol: string
}

export function formatPrice(tryAmount: number, currency?: FiatCurrency): FormattedPrice {
  const activeCurrency = currency ?? (useAppStore.getState().currency as FiatCurrency)
  const fiatValue = tryToFiat(tryAmount, activeCurrency)
  const solValue = tryToSol(tryAmount)

  const fiatNumber = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(fiatValue)

  const solNumber = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  }).format(solValue)

  return {
    tryAmount,
    currency: activeCurrency,
    fiatValue,
    solValue,
    fiat: `${SYMBOLS[activeCurrency]}${fiatNumber}`,
    sol: `${solNumber} SOL`,
  }
}
