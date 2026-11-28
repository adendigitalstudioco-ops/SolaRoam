export type WalletSummary = {
  solBalance: number
  change24hPercent: number
}

const MOCK_WALLET_SUMMARY: WalletSummary = {
  solBalance: 12.48,
  change24hPercent: 2.4,
}

export async function fetchWalletSummary(): Promise<WalletSummary> {
  return MOCK_WALLET_SUMMARY
}
