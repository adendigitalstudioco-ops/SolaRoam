export type RoutePoint = {
  lat: number
  lng: number
}

export type RouteWaypoint = {
  index: number
  placeId: string
  message: string
}

export const DEMO_ROUTE: RoutePoint[] = [
  { lat: 41.0054, lng: 28.9768 },
  { lat: 41.0058, lng: 28.9774 },
  { lat: 41.0063, lng: 28.978 },
  { lat: 41.0068, lng: 28.9786 },
  { lat: 41.0073, lng: 28.9791 },
  { lat: 41.0078, lng: 28.9796 },
  { lat: 41.0082, lng: 28.98 },
  { lat: 41.0086, lng: 28.9802 },
  { lat: 41.0088, lng: 28.9797 },
  { lat: 41.0088, lng: 28.9792 },
  { lat: 41.0087, lng: 28.9787 },
  { lat: 41.0085, lng: 28.9782 },
  { lat: 41.0084, lng: 28.9779 },
  { lat: 41.009, lng: 28.9778 },
  { lat: 41.0098, lng: 28.9777 },
  { lat: 41.0107, lng: 28.9775 },
  { lat: 41.0118, lng: 28.9772 },
  { lat: 41.013, lng: 28.9769 },
  { lat: 41.0143, lng: 28.9765 },
  { lat: 41.0158, lng: 28.9761 },
  { lat: 41.0174, lng: 28.9757 },
  { lat: 41.0192, lng: 28.9753 },
  { lat: 41.0211, lng: 28.9749 },
  { lat: 41.0233, lng: 28.9745 },
  { lat: 41.0256, lng: 28.9741 },
]

export const ROUTE_WAYPOINTS: RouteWaypoint[] = [
  { index: 7, placeId: 'ayasofya', message: "You reached Hagia Sophia! You earned a Memory Card" },
  { index: 12, placeId: 'yerebatan', message: "You reached the Basilica Cistern! You earned a Memory Card" },
  { index: 24, placeId: 'galata', message: "You reached Galata Tower! You earned a Memory Card" },
]

export function haversineKm(a: RoutePoint, b: RoutePoint): number {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const lat1 = (a.lat * Math.PI) / 180
  const lat2 = (b.lat * Math.PI) / 180
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

export function cumulativeKm(points: RoutePoint[]): number[] {
  const result: number[] = [0]
  for (let i = 1; i < points.length; i += 1) {
    result.push(result[i - 1] + haversineKm(points[i - 1], points[i]))
  }
  return result
}
