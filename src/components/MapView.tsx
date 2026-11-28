import { useMemo } from 'react'
import OpenMap, { type MapMarkerSpec } from './OpenMap'
import type { CityEvent } from '../mock/events'
import type { Place, PlaceType } from '../mock/places'
import type { RoutePoint } from '../mock/route'

const TYPE_COLORS: Record<PlaceType, string> = {
  tourist: '#0d9488',
  partner: '#f59e0b',
  chain: '#7c3aed',
}

const TYPE_LABELS: Record<PlaceType, string> = {
  tourist: 'T',
  partner: '%',
  chain: 'S',
}

function markerHtml(color: string, label: string, size = 26) {
  return `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${color};border:3px solid #fff;box-shadow:0 1px 4px rgba(15,23,42,.4);display:flex;align-items:center;justify-content:center;color:#fff;font-size:11px;font-weight:700;">${label}</div>`
}

function popupHtml(title: string, subtitle?: string) {
  return `<div style="min-width:110px;font-family:inherit;"><p style="margin:0;font-size:12px;font-weight:700;color:#1e293b;">${title}</p>${
    subtitle
      ? `<p style="margin:2px 0 0;font-size:11px;font-weight:600;color:#0f766e;">${subtitle}</p>`
      : ''
  }</div>`
}

const USER_HTML = `<div style="width:18px;height:18px;border-radius:9999px;background:#0ea5e9;border:3px solid #fff;box-shadow:0 0 0 6px rgba(14,165,233,.25),0 2px 6px rgba(15,23,42,.5);"></div>`

type MapViewProps = {
  places: Place[]
  events: CityEvent[]
  routePoints: RoutePoint[]
  currentPosition: RoutePoint | null
  onSelectPlace: (place: Place) => void
  onSelectEvent: (event: CityEvent) => void
}

export default function MapView({
  places,
  events,
  routePoints,
  currentPosition,
  onSelectPlace,
  onSelectEvent,
}: MapViewProps) {
  const markers = useMemo<MapMarkerSpec[]>(() => {
    const placeMarkers = places.map((place) => ({
      id: place.id,
      lat: place.lat,
      lng: place.lng,
      html: markerHtml(TYPE_COLORS[place.type], TYPE_LABELS[place.type]),
      popup: popupHtml(place.name),
      onClick: () => onSelectPlace(place),
    }))

    const eventMarkers = events.map((event) => ({
      id: event.id,
      lat: event.lat,
      lng: event.lng,
      html: markerHtml('#e11d48', 'E'),
      popup: popupHtml(event.title, event.time),
      onClick: () => onSelectEvent(event),
    }))

    const userMarkers = currentPosition
      ? [
          {
            id: 'current-position',
            lat: currentPosition.lat,
            lng: currentPosition.lng,
            html: USER_HTML,
          },
        ]
      : []

    return [...placeMarkers, ...eventMarkers, ...userMarkers]
  }, [places, events, currentPosition, onSelectPlace, onSelectEvent])

  return (
    <OpenMap
      center={{ lat: 41.0082, lng: 28.9784 }}
      zoom={13}
      markers={markers}
      route={routePoints}
      className="h-full w-full"
    />
  )
}
