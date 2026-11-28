import { useEffect, useState } from 'react'

const cache = new Map<string, string | null>()

type RemoteImageOptions = {
  localSources?: string[]
  fallbackTitles?: string[]
  usePicsumFallback?: boolean
}

const DEFAULT_OPTIONS: RemoteImageOptions = {}

function fallbackUrl(seedKey: string) {
  return `https://picsum.photos/seed/${encodeURIComponent(seedKey)}/1000/500`
}

function preload(url: string) {
  return new Promise<boolean>((resolve) => {
    const image = new Image()
    image.onload = () => resolve(true)
    image.onerror = () => resolve(false)
    image.src = url
  })
}

async function wikiSource(title: string) {
  try {
    const response = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`,
    )
    if (response.ok) {
      const data = await response.json()
      return data?.originalimage?.source ?? data?.thumbnail?.source ?? null
    }
  } catch {
    return null
  }
  return null
}

async function resolveImage(
  wikiTitle: string,
  seedKey: string,
  options: RemoteImageOptions,
) {
  for (const source of options.localSources ?? []) {
    if (await preload(source)) return source
  }
  for (const title of [wikiTitle, ...(options.fallbackTitles ?? [])]) {
    const candidate = await wikiSource(title)
    if (candidate && (await preload(candidate))) return candidate
  }
  if (options.usePicsumFallback !== false) {
    const fallback = fallbackUrl(seedKey)
    if (await preload(fallback)) return fallback
  }
  return null
}

function cacheKey(wikiTitle: string, options: RemoteImageOptions) {
  return [
    wikiTitle,
    ...(options.localSources ?? []),
    ...(options.fallbackTitles ?? []),
    options.usePicsumFallback === false ? 'no-picsum' : 'picsum',
  ].join('|')
}

export function useRemoteImage(
  wikiTitle: string,
  seedKey: string,
  options: RemoteImageOptions = DEFAULT_OPTIONS,
) {
  const key = cacheKey(wikiTitle, options)
  const [url, setUrl] = useState<string | null>(() => cache.get(key) ?? null)

  useEffect(() => {
    if (cache.has(key)) {
      setUrl(cache.get(key) ?? null)
      return
    }
    let cancelled = false
    resolveImage(wikiTitle, seedKey, options).then((result) => {
      cache.set(key, result)
      if (!cancelled) setUrl(result)
    })
    return () => {
      cancelled = true
    }
  }, [key, wikiTitle, seedKey, options])

  return url
}
