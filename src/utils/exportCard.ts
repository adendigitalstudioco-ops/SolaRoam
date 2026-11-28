import type { CollectedCard, GeoPoint } from '../store/useAppStore'

const WIDTH = 1050
const HEIGHT = 1500

export function buildQrMatrix(seed: string, size = 21): boolean[][] {
  const hash = (x: number, y: number): boolean => {
    const text = `${seed}:${x}:${y}`
    let h = 2166136261
    for (let i = 0; i < text.length; i += 1) {
      h ^= text.charCodeAt(i)
      h = Math.imul(h, 16777619)
    }
    return ((h >>> 0) % 100) < 48
  }

  const finderValue = (x: number, y: number): boolean => {
    const lx = x < 7 ? x : x - (size - 7)
    const ly = y < 7 ? y : y - (size - 7)
    if (lx === 0 || lx === 6 || ly === 0 || ly === 6) return true
    if (lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4) return true
    return false
  }

  const matrix: boolean[][] = []
  for (let y = 0; y < size; y += 1) {
    const row: boolean[] = []
    for (let x = 0; x < size; x += 1) {
      const topLeft = x < 7 && y < 7
      const topRight = x >= size - 7 && y < 7
      const bottomLeft = x < 7 && y >= size - 7
      row.push(topLeft || topRight || bottomLeft ? finderValue(x, y) : hash(x, y))
    }
    matrix.push(row)
  }
  return matrix
}

function routePath(points: GeoPoint[], x: number, y: number, w: number, h: number): string {
  if (points.length === 0) return ''
  const lats = points.map((p) => p.lat)
  const lngs = points.map((p) => p.lng)
  const minLat = Math.min(...lats)
  const maxLat = Math.max(...lats)
  const minLng = Math.min(...lngs)
  const maxLng = Math.max(...lngs)
  const latRange = maxLat - minLat || 1
  const lngRange = maxLng - minLng || 1
  return points
    .map((p, index) => {
      const px = x + ((p.lng - minLng) / lngRange) * w
      const py = y + ((maxLat - p.lat) / latRange) * h
      return `${index === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`
    })
    .join(' ')
}

function drawTulip(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, rotation: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.scale(scale, scale)
  ctx.fillStyle = 'rgba(253, 230, 138, 0.55)'
  ctx.beginPath()
  ctx.moveTo(0, -34)
  ctx.bezierCurveTo(-26, -10, -20, 20, 0, 34)
  ctx.bezierCurveTo(20, 20, 26, -10, 0, -34)
  ctx.fill()
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.35)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(0, 34)
  ctx.lineTo(0, 62)
  ctx.stroke()
  ctx.restore()
}

function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startSize: number,
  family: string,
): number {
  let size = startSize
  while (size > 24) {
    ctx.font = `bold ${size}px ${family}`
    if (ctx.measureText(text).width <= maxWidth) break
    size -= 2
  }
  return size
}

function drawCard(ctx: CanvasRenderingContext2D, card: CollectedCard) {
  const background = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT)
  background.addColorStop(0, '#0b3b3a')
  background.addColorStop(0.55, '#0f2f33')
  background.addColorStop(1, '#0f172a')
  ctx.fillStyle = background
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  const glow = ctx.createRadialGradient(WIDTH * 0.75, HEIGHT * 0.15, 40, WIDTH * 0.75, HEIGHT * 0.15, 520)
  glow.addColorStop(0, 'rgba(20, 184, 166, 0.35)')
  glow.addColorStop(1, 'rgba(20, 184, 166, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  ctx.strokeStyle = 'rgba(253, 230, 138, 0.8)'
  ctx.lineWidth = 6
  ctx.strokeRect(40, 40, WIDTH - 80, HEIGHT - 80)
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.3)'
  ctx.lineWidth = 2
  ctx.strokeRect(58, 58, WIDTH - 116, HEIGHT - 116)

  drawTulip(ctx, 100, 100, 1, -0.4)
  drawTulip(ctx, WIDTH - 100, 100, 1, 0.4)
  drawTulip(ctx, 100, HEIGHT - 100, 0.9, 2.7)
  drawTulip(ctx, WIDTH - 100, HEIGHT - 100, 0.9, -2.7)

  const photo = ctx.createLinearGradient(100, 110, 950, 680)
  photo.addColorStop(0, '#0f766e')
  photo.addColorStop(0.55, '#14b8a6')
  photo.addColorStop(1, '#f59e0b')
  ctx.fillStyle = photo
  ctx.fillRect(100, 110, 850, 560)

  ctx.fillStyle = 'rgba(15, 23, 42, 0.25)'
  ctx.beginPath()
  ctx.arc(850, 250, 220, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)'
  ctx.beginPath()
  ctx.arc(760, 540, 150, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = 'rgba(15, 23, 42, 0.5)'
  ctx.fillRect(100, 540, 850, 130)

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'
  ctx.font = '600 24px "Segoe UI", Arial, sans-serif'
  ctx.fillText('TRAVELER PASSPORT', 128, 160)

  const badgeText = `${card.rarityLabel} • #${String(card.serial).padStart(4, '0')}/${card.total}`
  ctx.font = 'bold 22px "Segoe UI", Arial, sans-serif'
  const badgeWidth = ctx.measureText(badgeText).width + 40
  ctx.fillStyle = 'rgba(245, 158, 11, 0.95)'
  ctx.fillRect(950 - badgeWidth, 132, badgeWidth, 46)
  ctx.fillStyle = '#1e293b'
  ctx.fillText(badgeText, 950 - badgeWidth + 20, 164)

  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
  ctx.font = '500 26px "Segoe UI", Arial, sans-serif'
  ctx.fillText('M E M O R Y  C A R D', 128, 730)

  const nameSize = fitFont(ctx, card.placeName, 850, 76, 'Georgia, "Times New Roman", serif')
  ctx.fillStyle = '#ffffff'
  ctx.font = `bold ${nameSize}px Georgia, "Times New Roman", serif`
  ctx.fillText(card.placeName, 100, 805)

  ctx.fillStyle = 'rgba(254, 243, 199, 0.9)'
  ctx.font = '400 32px "Segoe UI", Arial, sans-serif'
  ctx.fillText(`${card.city}, ${card.country}`, 100, 855)

  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)'
  ctx.fillRect(100, 900, 470, 180)
  const path = routePath(card.routePoints, 122, 918, 426, 144)
  if (path) {
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.95)'
    ctx.lineWidth = 6
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    ctx.stroke(new Path2D(path))
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)'
  ctx.font = '500 20px "Segoe UI", Arial, sans-serif'
  ctx.fillText('MINI ROUTE TRACE', 122, 1112)

  const collected = new Date(card.collectedAt).toLocaleString('en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
  ctx.font = '500 26px "Segoe UI", Arial, sans-serif'
  ctx.fillText(collected, 100, 1170)
  ctx.fillStyle = 'rgba(203, 213, 225, 0.8)'
  ctx.font = '400 24px "Segoe UI", Arial, sans-serif'
  ctx.fillText(`${card.lat.toFixed(5)}, ${card.lng.toFixed(5)}`, 100, 1212)
  ctx.fillStyle = 'rgba(94, 234, 212, 0.9)'
  ctx.font = '600 20px "Segoe UI", Arial, sans-serif'
  ctx.fillText('VERIFIED WITH SOLANA', 100, 1262)

  const qrSize = 168
  const qrX = 790
  const qrY = 1150
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(qrX - 12, qrY - 12, qrSize + 24, qrSize + 24)
  const matrix = buildQrMatrix(card.photoSeed + card.id)
  const cell = qrSize / matrix.length
  ctx.fillStyle = '#0f172a'
  matrix.forEach((row, y) => {
    row.forEach((value, x) => {
      if (value) ctx.fillRect(qrX + x * cell, qrY + y * cell, cell, cell)
    })
  })

  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)'
  ctx.font = '400 20px "Segoe UI", Arial, sans-serif'
  ctx.fillText('Solaroam • Istanbul, Turkey', 100, 1410)
}

export function downloadCardJpeg(card: CollectedCard, options?: { bleed?: boolean }): void {
  if (options?.bleed) {
    // bleed is not used in this demo export
  }
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  drawCard(ctx, card)

  canvas.toBlob(
    (blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `memory-card-${card.placeId}.jpg`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    },
    'image/jpeg',
    0.95,
  )
}
