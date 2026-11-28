import { useEffect, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'

const STYLE_URL = 'https://tiles.openfreemap.org/styles/positron'

export type MapMarkerSpec = {
  id: string
  lat: number
  lng: number
  html: string
  popup?: string
  onClick?: () => void
}

type OpenMapProps = {
  center: { lat: number; lng: number }
  zoom?: number
  markers?: MapMarkerSpec[]
  route?: { lat: number; lng: number }[]
  fitRoute?: boolean
  focus?: { lat: number; lng: number; token: number } | null
  locked?: boolean
  scrollZoom?: boolean
  className?: string
}

function routeFeature(route: { lat: number; lng: number }[]) {
  return {
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'LineString' as const,
      coordinates: route.map((point) => [point.lng, point.lat]),
    },
  }
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    const context =
      canvas.getContext('webgl') ??
      canvas.getContext('experimental-webgl') ??
      canvas.getContext('webgl2')
    return Boolean(context)
  } catch {
    return false
  }
}

export default function OpenMap({
  center,
  zoom = 13,
  markers = [],
  route = [],
  fitRoute = false,
  focus = null,
  locked = false,
  scrollZoom = true,
  className = '',
}: OpenMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const loadedRef = useRef(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    if (mapRef.current) return

    console.info('[OpenMap] container size', {
      clientWidth: container.clientWidth,
      clientHeight: container.clientHeight,
    })
    const webgl = detectWebGL()
    console.info('[OpenMap] WebGL destekli:', webgl)
    if (!webgl) {
      console.error('MAP ERROR: WebGL desteklenmiyor')
      setFailed(true)
      return
    }

    setFailed(false)
    setReady(false)
    loadedRef.current = false

    let map: maplibregl.Map
    try {
      map = new maplibregl.Map({
        container,
        style: STYLE_URL,
        center: [center.lng, center.lat],
        zoom,
        attributionControl: false,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
      })
    } catch (error) {
      console.error('MAP ERROR', error)
      setFailed(true)
      return
    }

    map.touchZoomRotate.disableRotation()

    map.on('load', () => {
      loadedRef.current = true
      setReady(true)
      map.resize()
    })

    map.on('error', (event) => {
      console.error('MAP ERROR', event)
      if (!loadedRef.current) setFailed(true)
    })

    mapRef.current = map

    return () => {
      loadedRef.current = false
      mapRef.current = null
      setReady(false)
      map.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [retryKey])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    map.jumpTo({ center: [center.lng, center.lat] })
  }, [center.lat, center.lng])

  useEffect(() => {
    if (!ready) return
    const map = mapRef.current
    if (!map || !focus) return
    map.flyTo({ center: [focus.lng, focus.lat], zoom: 16, duration: 900 })
  }, [focus, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const handlers = [
      map.dragPan,
      map.scrollZoom,
      map.doubleClickZoom,
      map.touchZoomRotate,
      map.boxZoom,
      map.keyboard,
    ]
    handlers.forEach((handler) => {
      if (locked) handler.disable()
      else handler.enable()
    })
    if (!scrollZoom) map.scrollZoom.disable()
  }, [locked, scrollZoom, ready])

  useEffect(() => {
    if (!ready) return
    const map = mapRef.current
    if (!map) return

    const created: maplibregl.Marker[] = []
    const popups: maplibregl.Popup[] = []
    markers.forEach((spec) => {
      const element = document.createElement('div')
      element.innerHTML = spec.html
      element.style.cursor = spec.onClick || spec.popup ? 'pointer' : ''

      if (spec.onClick || spec.popup) {
        element.addEventListener('click', (event) => {
          event.stopPropagation()
          if (spec.onClick) spec.onClick()
          if (spec.popup) {
            const popup = new maplibregl.Popup({ offset: 18, closeButton: false })
              .setLngLat([spec.lng, spec.lat])
              .setHTML(spec.popup)
              .addTo(map)
            popups.push(popup)
          }
        })
      }

      const marker = new maplibregl.Marker({ element, anchor: 'center' })
        .setLngLat([spec.lng, spec.lat])
        .addTo(map)
      created.push(marker)
    })

    return () => {
      created.forEach((marker) => marker.remove())
      popups.forEach((popup) => popup.remove())
    }
  }, [markers, ready])

  useEffect(() => {
    if (!ready) return
    const map = mapRef.current
    if (!map) return

    if (route.length < 2) {
      if (map.getLayer('route-line')) map.removeLayer('route-line')
      if (map.getSource('route')) map.removeSource('route')
      return
    }

    const data = routeFeature(route)
    const source = map.getSource('route') as maplibregl.GeoJSONSource | undefined
    if (source) {
      source.setData(data)
    } else {
      map.addSource('route', { type: 'geojson', data })
      map.addLayer({
        id: 'route-line',
        type: 'line',
        source: 'route',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#0e7c86', 'line-width': 4, 'line-opacity': 0.9 },
      })
    }

    if (fitRoute) {
      const bounds = new maplibregl.LngLatBounds()
      route.forEach((point) => bounds.extend([point.lng, point.lat]))
      map.fitBounds(bounds, { padding: 28, maxZoom: 15, duration: 0 })
    }
  }, [route, fitRoute, ready])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const resize = () => {
      const map = mapRef.current
      if (!map) return
      map.resize()
    }

    const observer = new ResizeObserver(resize)
    observer.observe(container)
    window.addEventListener('resize', resize)
    window.addEventListener('app:tabchange', resize)
    document.addEventListener('visibilitychange', resize)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('app:tabchange', resize)
      document.removeEventListener('visibilitychange', resize)
    }
  }, [])

  const retry = () => {
    setFailed(false)
    setReady(false)
    setRetryKey((current) => current + 1)
  }

  return (
    <div className={`relative h-full w-full min-h-[1px] overflow-hidden bg-slate-100 ${className}`}>
      <div ref={containerRef} className="absolute inset-0 h-full w-full" />
      {failed && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-slate-100/90 px-6 text-center">
          <p className="text-[13px] font-semibold text-slate-400">Couldn't load the map</p>
          <button
            type="button"
            onClick={retry}
            className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-[12px] font-semibold text-slate-600 shadow-sm"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  )
}
