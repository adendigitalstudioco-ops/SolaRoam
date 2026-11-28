type SecureScreenBridge = {
  setEnabled: (enabled: boolean) => void
}

declare global {
  interface Window {
    GezginSecureScreen?: SecureScreenBridge
  }
}

export function setScreenCaptureBlocked(enabled: boolean) {
  window.GezginSecureScreen?.setEnabled(enabled)
  document.documentElement.dataset.screenCaptureBlocked = enabled ? 'true' : 'false'
}
