export function triggerHaptic(pattern: number | number[] = 8) {
  if (typeof navigator === 'undefined') return

  const navigatorWithVibrate = navigator as Navigator & {
    vibrate?: (pattern: number | number[]) => boolean
  }

  try {
    navigatorWithVibrate.vibrate?.(pattern)
  } catch {
    // Haptics are best-effort and unavailable in many browsers.
  }
}
