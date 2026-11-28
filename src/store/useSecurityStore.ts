import { create } from 'zustand'

export type AutoLockDelay = 'immediate' | '1m' | '5m' | '15m'
export type TwoFactorMethod = 'app' | 'sms'

type SecurityState = {
  appLockEnabled: boolean
  biometricEnabled: boolean
  autoLock: AutoLockDelay
  transactionApproval: boolean
  twoFactorEnabled: boolean
  twoFactorMethod: TwoFactorMethod
  screenshotBlock: boolean
  setAppLockEnabled: (value: boolean) => void
  setBiometricEnabled: (value: boolean) => void
  setAutoLock: (value: AutoLockDelay) => void
  setTransactionApproval: (value: boolean) => void
  setTwoFactorEnabled: (value: boolean) => void
  setTwoFactorMethod: (value: TwoFactorMethod) => void
  setScreenshotBlock: (value: boolean) => void
}

export const useSecurityStore = create<SecurityState>((set) => ({
  appLockEnabled: false,
  biometricEnabled: false,
  autoLock: 'immediate',
  transactionApproval: false,
  twoFactorEnabled: false,
  twoFactorMethod: 'app',
  screenshotBlock: false,
  setAppLockEnabled: (value) => set({ appLockEnabled: value }),
  setBiometricEnabled: (value) => set({ biometricEnabled: value }),
  setAutoLock: (value) => set({ autoLock: value }),
  setTransactionApproval: (value) => set({ transactionApproval: value }),
  setTwoFactorEnabled: (value) => set({ twoFactorEnabled: value }),
  setTwoFactorMethod: (value) => set({ twoFactorMethod: value }),
  setScreenshotBlock: (value) => set({ screenshotBlock: value }),
}))
