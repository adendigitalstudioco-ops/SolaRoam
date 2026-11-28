const PIN_KEY = 'gezgin.security.pin'
const DB_NAME = 'gezgin-secure'
const DB_VERSION = 1
const KEY_STORE = 'keys'
const KEY_ID = 'pin-key'

type NativeSecureStore = {
  setItem: (key: string, value: string) => Promise<void>
  getItem: (key: string) => Promise<string | null>
  removeItem: (key: string) => Promise<void>
}

declare global {
  interface Window {
    GezginSecureStore?: NativeSecureStore
  }
}

function openKeyDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      request.result.createObjectStore(KEY_STORE)
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function getKey(): Promise<CryptoKey> {
  const db = await openKeyDb()
  const existing = await new Promise<CryptoKey | undefined>((resolve, reject) => {
    const transaction = db.transaction(KEY_STORE, 'readonly')
    const request = transaction.objectStore(KEY_STORE).get(KEY_ID)
    request.onsuccess = () => resolve(request.result as CryptoKey | undefined)
    request.onerror = () => reject(request.error)
  })
  if (existing) return existing

  const key = await crypto.subtle.generateKey(
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  )
  await new Promise<void>((resolve, reject) => {
    const transaction = db.transaction(KEY_STORE, 'readwrite')
    transaction.objectStore(KEY_STORE).put(key, KEY_ID)
    transaction.oncomplete = () => resolve()
    transaction.onerror = () => reject(transaction.error)
  })
  return key
}

function toBase64(bytes: Uint8Array): string {
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary)
}

function fromBase64(value: string): Uint8Array {
  const binary = atob(value)
  return Uint8Array.from(binary, (char) => char.charCodeAt(0))
}

export async function savePin(pin: string): Promise<void> {
  if (window.GezginSecureStore) {
    await window.GezginSecureStore.setItem(PIN_KEY, pin)
    return
  }

  const key = await getKey()
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(pin),
  )
  localStorage.setItem(
    PIN_KEY,
    JSON.stringify({
      iv: toBase64(iv),
      data: toBase64(new Uint8Array(encrypted)),
    }),
  )
}

export async function hasPin(): Promise<boolean> {
  if (window.GezginSecureStore) {
    return (await window.GezginSecureStore.getItem(PIN_KEY)) !== null
  }
  return localStorage.getItem(PIN_KEY) !== null
}

export async function verifyPin(pin: string): Promise<boolean> {
  if (window.GezginSecureStore) {
    return (await window.GezginSecureStore.getItem(PIN_KEY)) === pin
  }

  const raw = localStorage.getItem(PIN_KEY)
  if (!raw) return false

  try {
    const { iv, data } = JSON.parse(raw) as { iv: string; data: string }
    const key = await getKey()
    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: fromBase64(iv) },
      key,
      fromBase64(data),
    )
    return new TextDecoder().decode(decrypted) === pin
  } catch {
    return false
  }
}

export async function clearPin(): Promise<void> {
  if (window.GezginSecureStore) {
    await window.GezginSecureStore.removeItem(PIN_KEY)
    return
  }
  localStorage.removeItem(PIN_KEY)
}
